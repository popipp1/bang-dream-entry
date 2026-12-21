import {spawnSync} from 'node:child_process'
import {resolve} from 'node:path'
import {existsSync} from 'node:fs'
const api=resolve(import.meta.dirname,'../../moegirl-api/scripts/api.mjs')
if (!existsSync(api)) {
  console.error('请将 moegirl-api 安装在 bang-dream-entry 同级。离线检索和校验仍可使用。')
  process.exitCode=2
} else {
  const result=spawnSync(process.execPath,[api,...process.argv.slice(2)],{stdio:'inherit'})
  process.exitCode=result.status??1
}
