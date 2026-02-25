// Función login
function login(email, password) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const correctEmail = "admin@gmail.com";
            const correctPassword = "12345";

            if (email === correctEmail && password === correctPassword) {

                resolve("Login exitoso");

            } else {

                reject("Credenciales incorrectas");

            }

        }, 2000);

    });

}


// función async
async function startLogin() {

    try {

        const result = await login("admin@gmail.com", "12345");

        console.log(result);

    } catch (error) {

        console.log(error);

    }

}


// ejecutar
startLogin();