// Lossless byte-plane reconstruction. The output is the exact V117 runtime GLB.
export function restoreRuntime(buffer){
 const bytes=new Uint8Array(buffer),view=new DataView(buffer);const size=view.getUint32(0,true);if(size>8192||size<10||size+4>=bytes.length)throw Error('Invalid runtime header');
 const meta=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+size)));if(meta.version!==1||!Array.isArray(meta.ranges)||meta.ranges.length!==4)throw Error('Unsupported runtime format');
 const out=bytes.slice(4+size);let end=0;
 for(const {offset,length,stride} of meta.ranges){if(!Number.isInteger(offset)||!Number.isInteger(length)||![4,8,12,16].includes(stride)||offset<end||length%stride||offset+length>out.length)throw Error('Invalid geometry block');end=offset+length;const source=out.slice(offset,end),count=length/stride;
  for(let lane=0;lane<stride;lane++){let value=0;for(let row=0;row<count;row++){value=(value+source[lane*count+row])&255;out[offset+row*stride+lane]=value;}}
 }
 if(new DataView(out.buffer).getUint32(0,true)!==0x46546c67||new DataView(out.buffer).getUint32(8,true)!==out.length)throw Error('Invalid reconstructed GLB');return out.buffer;
}
export async function decodeRuntime(packed){const decompressed=await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();return restoreRuntime(decompressed);}
