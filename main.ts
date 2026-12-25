import{readdirSync as d,readFileSync as r,writeFileSync as w}from"node:fs"
var i=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output",n=d(i).find(f=>f.endsWith(".in")),t=r(i+"/"+n,"utf8"),s=t.split("\n")
t.endsWith("\n")&&s.pop()
w(o+"/"+n.slice(0,-2)+"out",t?s.map(l=>[...l].reverse().join("")).join("\n")+"\n":"")
