var http = required('http');
http.createserver(function(req,res){
  res.write('Hello, World! Code It!!');
  res.end();
}).listen(8080);
