self.addEventListener("message",function(e){
    var c = 0;
    for( var i = 3; i<e.data; i++){
        if(i%j === 0){
            isprime = false;
            break;
        }
    }
    if(isprime){
        c += 1;
    }
    postMessage(c)
},false);