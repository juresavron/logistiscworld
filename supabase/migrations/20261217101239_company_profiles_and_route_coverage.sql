-- Extend catalog validation for sourced route coverage, vehicle services and company aliases.
create or replace function catalog_private.validate_company(p jsonb, publishing boolean) returns void
language plpgsql set search_path = '' as $$
declare field text; item jsonb; office jsonb; service text; parsed_date date;
begin
  if jsonb_typeof(p) is distinct from 'object' or pg_column_size(p) > 50000 then
    raise invalid_parameter_value using message = 'Invalid company';
  end if;
  foreach field in array array['id','slug','name','legalName','summary','description','website','email','phone','whatsapp','sourceUrl','checkedAt','tone','initials'] loop
    if jsonb_typeof(p->field) is distinct from 'string' then raise invalid_parameter_value using message = 'Missing company field'; end if;
  end loop;
  if length(p->>'id') not between 1 and 80 or length(p->>'slug') > 100 or length(p->>'name') > 100
    or length(p->>'legalName') > 150 or length(p->>'summary') > 260 or length(p->>'description') > 3000
    or length(p->>'initials') not between 1 and 3 or p->>'tone' not in ('green','blue','rust','plum')
    or jsonb_typeof(p->'isSample') is distinct from 'boolean'
    or (p ? 'featured' and jsonb_typeof(p->'featured') <> 'boolean') then
    raise invalid_parameter_value using message = 'Invalid company field';
  end if;
  foreach field in array array['website','sourceUrl'] loop
    if length(p->>field) > 300 or (p->>field <> '' and (p->>field !~ '^https://[^/?#[:space:]@]+([/?#]|$)' or p->>field ~ '[[:cntrl:]]')) then
      raise invalid_parameter_value using message = 'Invalid website';
    end if;
  end loop;
  if length(p->>'email') > 150 or (p->>'email' <> '' and p->>'email' !~ '^[^[:space:]@?&#]+@[^[:space:]@?&#]+\.[^[:space:]@?&#]+$') then raise invalid_parameter_value using message = 'Invalid email'; end if;
  foreach field in array array['phone','whatsapp'] loop
    if p->>field <> '' and p->>field !~ '^\+[1-9][0-9]{6,14}$' then raise invalid_parameter_value using message = 'Invalid phone'; end if;
  end loop;
  foreach field in array array['types','services','capabilities','offices','coverage'] loop
    if jsonb_typeof(p->field) is distinct from 'array' then raise invalid_parameter_value using message = 'Invalid company list'; end if;
  end loop;
  if jsonb_array_length(p->'types') > 5 or jsonb_array_length(p->'services') > 8 or jsonb_array_length(p->'capabilities') > 4
    or jsonb_array_length(p->'offices') not between 1 and 20 or jsonb_array_length(p->'coverage') > 8 then raise invalid_parameter_value using message = 'Company list too long'; end if;
  for item in select value from jsonb_array_elements(p->'types') loop
    if item #>> '{}' not in ('Freight forwarder','Carrier','Customs broker','Warehouse operator','Vehicle service provider') or jsonb_typeof(item) <> 'string' then raise invalid_parameter_value using message = 'Invalid type'; end if;
  end loop;
  for item in select value from jsonb_array_elements(p->'services') loop
    if item #>> '{}' not in ('road','sea','air','customs','warehouse','forwarding','rail','vehicle-services') or jsonb_typeof(item) <> 'string' then raise invalid_parameter_value using message = 'Invalid service'; end if;
  end loop;
  for item in select value from jsonb_array_elements(p->'capabilities') loop
    if item #>> '{}' not in ('Refrigerated cargo','Dangerous goods','Oversized cargo','E-commerce fulfilment') or jsonb_typeof(item) <> 'string' then raise invalid_parameter_value using message = 'Invalid capability'; end if;
  end loop;
  for office in select value from jsonb_array_elements(p->'offices') loop
    if jsonb_typeof(office) <> 'object' or jsonb_typeof(office->'city') is distinct from 'string' or length(office->>'city') > 80
      or coalesce(office->>'country','') not in ('SI','IT','AT','HR','HU','DE','CZ','SK','PL') or jsonb_typeof(office->'primary') is distinct from 'boolean' then raise invalid_parameter_value using message = 'Invalid office'; end if;
    foreach field in array array['address','postalCode','email','phone','fax'] loop
      if office ? field and (jsonb_typeof(office->field) <> 'string' or length(office->>field) > 200) then raise invalid_parameter_value using message = 'Invalid office field'; end if;
    end loop;
    foreach field in array array['phone','fax'] loop
      if office ? field and office->>field !~ '^\+[1-9][0-9]{6,14}$' then raise invalid_parameter_value using message = 'Invalid office phone'; end if;
    end loop;
    if office ? 'email' and (length(office->>'email') > 150 or office->>'email' !~ '^[^[:space:]@?&#]+@[^[:space:]@?&#]+\.[^[:space:]@?&#]+$') then raise invalid_parameter_value using message = 'Invalid office email'; end if;
    if office ? 'postalCode' and length(office->>'postalCode') > 20 then raise invalid_parameter_value using message = 'Invalid postcode'; end if;
  end loop;
  for item in select value from jsonb_array_elements(p->'coverage') loop
    if jsonb_typeof(item) <> 'object' or not (p->'services' ? coalesce(item->>'service','')) or jsonb_typeof(item->'countries') is distinct from 'array'
      then raise invalid_parameter_value using message = 'Invalid coverage'; end if;
    if jsonb_array_length(item->'countries') > 9 or exists (select 1 from jsonb_array_elements(item->'countries') c where jsonb_typeof(c) <> 'string' or c #>> '{}' not in ('SI','IT','AT','HR','HU','DE','CZ','SK','PL')) then raise invalid_parameter_value using message = 'Invalid coverage country'; end if;
  end loop;
  if (select count(*) <> count(distinct value->>'service') from jsonb_array_elements(p->'coverage')) then raise invalid_parameter_value using message = 'Duplicate coverage service'; end if;
  if p ? 'listingNote' and (jsonb_typeof(p->'listingNote') <> 'string' or length(p->>'listingNote') > 2000) then raise invalid_parameter_value using message = 'Invalid source note'; end if;
  foreach field in array array['serviceDetails','additionalSources'] loop
    if p ? field then
      if jsonb_typeof(p->field) <> 'array' or jsonb_array_length(p->field) > (case when field='serviceDetails' then 20 else 10 end) then raise invalid_parameter_value using message = 'Invalid supplementary details'; end if;
      for item in select value from jsonb_array_elements(p->field) loop
        if jsonb_typeof(item) <> 'string' or length(item #>> '{}') > (case when field='serviceDetails' then 200 else 300 end)
          or (field='additionalSources' and item #>> '{}' !~ '^https://[^/?#[:space:]@]+([/?#]|$)') then raise invalid_parameter_value using message = 'Invalid supplementary detail'; end if;
      end loop;
    end if;
  end loop;
  foreach field in array array['aliases','relatedSlugs'] loop
    if p ? field then
      if jsonb_typeof(p->field) <> 'array' or jsonb_array_length(p->field) > 10 then raise invalid_parameter_value using message = 'Invalid related company information'; end if;
      for item in select value from jsonb_array_elements(p->field) loop
        if jsonb_typeof(item) <> 'string' or length(trim(item #>> '{}')) not between 1 and 100
          or (field='relatedSlugs' and item #>> '{}' !~ '^[a-z0-9]+(-[a-z0-9]+)*$') then raise invalid_parameter_value using message = 'Invalid related company value'; end if;
      end loop;
    end if;
  end loop;
  if p->>'checkedAt' <> '' then
    begin parsed_date := (p->>'checkedAt')::date; exception when others then raise invalid_parameter_value using message = 'Invalid review date'; end;
    if p->>'checkedAt' !~ '^\d{4}-\d{2}-\d{2}$' then raise invalid_parameter_value using message = 'Invalid review date'; end if;
  end if;
  if publishing then
    if p->>'slug' !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(p->>'slug') < 3 or length(trim(p->>'name')) < 3
      or length(trim(p->>'legalName')) < 3 or length(trim(p->>'summary')) < 25 or (p->>'isSample')::boolean
      or jsonb_array_length(p->'types') = 0 or jsonb_array_length(p->'services') = 0
      or not exists (select 1 from jsonb_array_elements(p->'offices') o where o->>'country' = 'SI')
      or (select count(*) from jsonb_array_elements(p->'offices') o where o->>'primary' = 'true') <> 1
      or exists (select 1 from jsonb_array_elements(p->'offices') o where length(trim(o->>'city')) < 2)
      or (p->>'website' = '' and p->>'email' = '' and p->>'phone' = '') or p->>'sourceUrl' = ''
      or parsed_date is null or parsed_date > current_date then raise invalid_parameter_value using message = 'Company is not ready to publish'; end if;
  end if;
end;
$$;
revoke all on function catalog_private.validate_company(jsonb, boolean) from public;

create or replace function catalog_private.search_document(p jsonb) returns text
language sql immutable security invoker set search_path = '' as $$
  select catalog_private.normalized(concat_ws(' ', p->>'name',p->>'legalName',p->'aliases',p->>'summary',p->>'description',
      p->'serviceDetails',p->'types',p->'capabilities',p->'offices',
      (select string_agg(case value when 'road' then 'Road transport' when 'sea' then 'Sea freight' when 'air' then 'Air freight' when 'customs' then 'Customs clearance' when 'warehouse' then 'Warehousing' when 'forwarding' then 'Freight forwarding' when 'rail' then 'Rail freight' when 'vehicle-services' then 'Vehicle services' end,' ') from jsonb_array_elements_text(p->'services')),
      'Slovenia'));
$$;
revoke all on function catalog_private.search_document(jsonb) from public;

