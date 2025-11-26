const dns = require('dns');


dns.resolve4("gooogle.com",(err,res)=>console.log("IP Address :",res));

dns.lookup("google.com",(err,res)=>console.log("IP Address using lookup :",res));
dns.reverse("142.250.183.14",(err,res)=>console.log("Domain Name",res))