import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { randomUUID } from "node:crypto";

beforeEach(()=>{
  vi.resetModules();
  const storage=new Map<string,string>();
  vi.stubGlobal("crypto",{randomUUID});
  vi.stubGlobal("localStorage",{getItem:(k:string)=>storage.get(k)??null,setItem:(k:string,v:string)=>storage.set(k,v),removeItem:(k:string)=>storage.delete(k)});
  vi.stubGlobal("document",{cookie:"",referrer:"https://google.com/search?q=private"});
  vi.stubGlobal("navigator",{userAgent:"Mozilla/5.0 Chrome",webdriver:false});
  vi.stubGlobal("location",{search:"?utm_campaign=launch-2026",hostname:"freightforwarderslovenia.eu",protocol:"https:"});
});
afterEach(()=>vi.unstubAllGlobals());
describe("anonymous browser and session tracking",()=>{
  it("reuses a browser and session across pages and tabs, then starts a new session after inactivity",async()=>{
    const {audienceEvent}=await import("./audience-client");
    const first=audienceEvent("page_view","/",0,1000), second=audienceEvent("page_view","/companies",0,2000);
    expect(second.visitor).toBe(first.visitor);expect(second.session).toBe(first.session);expect(second.engaged).toBe(true);
    const later=audienceEvent("page_view","/blog",0,2000+31*60_000);
    expect(later.visitor).toBe(first.visitor);expect(later.session).not.toBe(first.session);expect(later.engaged).toBe(false);
  });
  it("persists attribution through internal navigation and records active time",async()=>{
    const {audienceEvent}=await import("./audience-client");
    const first=audienceEvent("page_view","/",0,1000);
    Object.assign(location,{search:""});Object.assign(document,{referrer:"https://freightforwarderslovenia.eu/"});
    const active=audienceEvent("engagement","/",10,11000);
    expect(active.source).toBe("search");expect(active.campaign).toBe("launch-2026");expect(active.session).toBe(first.session);expect(active.engaged).toBe(true);expect(active.seconds).toBe(10);
  });
  it("falls back to a stable in-memory browser when storage is blocked",async()=>{
    vi.stubGlobal("localStorage",{getItem:()=>{throw Error("blocked");},setItem:()=>{throw Error("blocked");}});
    const {audienceEvent}=await import("./audience-client");
    const first=audienceEvent("page_view","/",0,1000),second=audienceEvent("page_view","/blog",0,2000);
    expect(second.visitor).toBe(first.visitor);expect(second.session).toBe(first.session);
  });
  it("marks administrators, tests and webdriver without sending identifiers",async()=>{
    const {audienceEvent,excludeThisBrowser}=await import("./audience-client");
    Object.assign(navigator,{webdriver:true});expect(audienceEvent("page_view","/").quality).toBe("automation");
    Object.assign(navigator,{webdriver:false});Object.assign(location,{search:"?analytics_test=1"});
    expect(audienceEvent("page_view","/").quality).toBe("test");
    excludeThisBrowser(true);const internal=audienceEvent("page_view","/");
    expect(internal.quality).toBe("internal");expect(internal.visitor).toBe("");expect(internal.session).toBe("");
  });
});
