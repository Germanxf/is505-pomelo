import {copyFileSync, mkdirSync} from 'node:fs'
mkdirSync('dist', {recursive: true})
for(const file of ["index.html", "LICENSE", "dashboard.js", "dashboard.css", "store.js", "timer.html", "budget.js"]) copyFileSync(file,'dist/'+file)
