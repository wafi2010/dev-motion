import { useEffect } from "react"
import { DevMotion } from "../dist/devmotion"

export function useMotion(callback) {

     useEffect(() => {
          callback(DevMotion)
     }, [])

}