self.onmessage = function(e){
    for( var k = 0; k<= e.data; k+=1){
        console.log(e.data);
        var s=k;
    }
    postMessage(s);
};