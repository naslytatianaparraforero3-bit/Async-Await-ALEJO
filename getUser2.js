// Obtener usuario
function getUser() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve({
                id: 1,
                nombre: "Nasly"
            });

        }, 1500);

    });

}


// Obtener tareas
function getTasksByUser(userId) {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve([
                "Estudiar JavaScript",
                "Hacer ejercicio",
                "Leer un libro"
            ]);

        }, 1000);

    });

}


// Función async
async function loadUserTasks() {

    try {

        const user = await getUser();

        const tasks = await getTasksByUser(user.id);

        console.log("Usuario:", user.nombre);

        console.log("Tareas:");

        tasks.forEach(task => {
            console.log("-", task);
        });

    } catch (error) {

        console.log("Error:", error);

    }

}


// ejecutar
loadUserTasks();