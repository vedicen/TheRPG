

function camelize(st){
    let nst = "";
    let toup = false;
    for (const s of st) {
        if (s == '-')
        {
            toup = true;
            continue;
        }
        else{
            if (toup){
                nst = nst + s.toUpperCase();
                toup = false;

            }
            else{
                nst = nst + s.toLowerCase() ;
            }
            
        }
        
    }
    return nst;
}

console.log(camelize('bac-col'))
console.log(camelize('-bac-col'))