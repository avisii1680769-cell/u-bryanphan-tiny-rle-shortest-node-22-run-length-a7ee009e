s=require('fs'),
p='/input/'+s.readdirSync('/input')[0],s.writeFileSync(p.replace(/in/g,'out'),s.readFileSync(p,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))
