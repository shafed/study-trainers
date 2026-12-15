/* Local, multilingual Whisper. Audio stays in the worker on this device. */
let model;
self.onmessage=async({data})=>{
 try{
  if(!model){
   self.postMessage({type:"status",text:"Загрузка модели Whisper (первый запуск)…"});
   const {pipeline,env}=await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1");
   env.allowLocalModels=false;
   env.backends.onnx.wasm.numThreads=1;
   model=await pipeline("automatic-speech-recognition","Xenova/whisper-tiny",{device:"wasm",dtype:"q8"});
  }
  self.postMessage({type:"status",text:"Распознаю запись на устройстве…"});
  const result=await model(data.audio,{language:"russian",task:"transcribe",chunk_length_s:25,stride_length_s:4});
  self.postMessage({type:"done",text:result.text||""});
 }catch(e){self.postMessage({type:"error",text:e.message||String(e)})}
};
