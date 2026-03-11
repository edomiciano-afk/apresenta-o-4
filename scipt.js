document.getElementById("btnBuscar").addEventListener("click",function() {
    
    fetch("https://jsonplaceholder.typicode.com/users/1")
         .then(res => res.json())
         .then(usuario => {
     
            //Convertendo para o padrão JSON:API
            const jsonApiFormat = {
                data: {
                    type: "users",
                    id: usuario.id,
                    attributes: {
                        name: usuario.name,
                        email: usuario.email,
                        username: usuario.username,
                    }
                }
            };
         
          document.getElementById("saida").textContent =
          JSON.stringify(jsonApiFormat, null, 4);
     });
     
    });