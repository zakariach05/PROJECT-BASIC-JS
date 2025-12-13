// 
class Task{
    constructor(id,title){
        this.id =id;
        this.title=title;
        this.completed =false; //par defaut non faite
    }
}

//
class Todo_List{
    constructor(){
        this.tasks=[]; // tableau de toutes les tâches
        this.load(); //charger les taches depuis localstorage
    }
    //Ajouter une tâche
    addTask(title){
        const id =Date.now();  // id unique simple
        const task =new Task(id,title);
        this.tasks.push(task);
        this.save();
    }
    //supprimer une tache
    removeTask(id){
        this.tasks=this.tasks.filter(taskk => taskk.id !== id);
        this.save();
    }
    //Marquer une tâche comme faite
    toggleTask(id){
        const task =this.tasks.find(task => task.id === id)
        if(task) this.completed == !task.completed;
        this.save();
    }
    //Sauvegarder //charger les tâches depuis LocalStorage (save, load)
    save(){
        localStorage.setItem("tasks" ,JSON.stringify(this.tasks));
    }
    load(){
        const data=JSON.parse(localStorage.getItem("tasks"));
        if(data) this.tasks = data.map(task => Object.assign(new Task(), task));
    }
}


// Manipulation du DOM

const todoo_list =new Todo_List();

function render(){
    const taskList =document.getElementById("taskList");
    taskList.innerHTML="";// vider la liste

        todoo_list.tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title;

        // style si complétée
        if(task.completed) 
        li.style.textDecoration = "line-through";
        li.style.color="black";
        li.style.fontSize="bold";
        li.style.fontSize="20px"

        // bouton supprimer
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.style.border="1px black solid";
        deleteBtn.style.borderRadius="10px";
        deleteBtn.style.color="white";
        deleteBtn.style.backgroundColor="red";
        deleteBtn.style.cursor="pointer"

        deleteBtn.style.borderRadius="10px";
        deleteBtn.onclick = () => {
        todoo_list.removeTask(task.id);
        render();
        };

        // toggle complété
        li.onclick = () => {
        todoo_list.toggleTask(task.id);
        render();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

document.getElementById("addBtn").onclick = () => {
    const input = document.getElementById("taskInput");
    const title = input.value.trim();
    if(title !== "") {
        todoo_list.addTask(title);
        input.value = "";
        render();
    }
};

// afficher au chargement
render();

