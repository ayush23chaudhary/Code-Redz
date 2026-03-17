import { useEffect } from 'react'

export default function useAnimation(fn, deps=[]){
  useEffect(()=>{
    if(typeof fn === 'function') fn()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
