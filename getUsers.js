// Función que retorna una promesa
function getUsers() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = true; // cambia a false para probar el error

            if (success) {

                resolve([
                    { id: 1, nombre: "Ana" },
                    { id: 2, nombre: "Luis" },
                    { id: 3, nombre: "Carlos" }
                ]);

            } else {

                reject("Error al cargar los usuarios");

            }

        }, 2000);

    });

}


// Función async/await
async function loadUsers() {

    try {

        const users = await getUsers();

        console.log("Usuarios cargados:");
        console.log(users);

    } catch (error) {

        console.log("Ocurrió un error:", error);

    }

}


// llamar función
loadUsers();