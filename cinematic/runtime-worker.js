import {decodeRuntime} from './runtime-decode.js';
self.onmessage=async ({data})=>{try{const buffer=await decodeRuntime(data);self.postMessage({buffer},[buffer]);}catch(e){self.postMessage({error:String(e?.message||e)});}};
