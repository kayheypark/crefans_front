// Hold a completed photo only while the current local round is active.
export function createPhotoGameGate(){
 let active=false,release:(()=>void)|undefined;
 return {
  setActive(value:boolean){active=value;if(!value){release?.();release=undefined;}},
  wait(){return active?new Promise<void>(resolve=>{release=resolve;}):Promise.resolve();},
  cancel(){active=false;release?.();release=undefined;},
 };
}
