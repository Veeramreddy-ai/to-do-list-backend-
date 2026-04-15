let API="http://localhost:3000/todos";

let data=[];

async function getData(){
    let res=await fetch(API,{
        method:"GET"
    });
    data=await res.json();
    console.log(data);
    display(data);


}
getData();


function display(d){
    let trs="";
    for(let i in d){
        trs+=`
            <tr>
                <td>${d[i].task}</td>
                <td>${d[i].time}</td>
                <td>
                    <button onclick="deleteTask('${d[i].id}');">Delete</button>
                </td>
                <td>
                    <button onclick="editTask('${d[i].id}');">Edit</button>
                </td>
            </tr>
        `
    }
    let table=`
        <table class="table">
            ${trs}
        </table>


    `
    console.log(table);
    document.getElementById("ref").innerHTML=table;
}


async function deleteTask(id){
   
    let r=confirm("want to delete?");
    if(r==false){
        return;
    }
    let res=await fetch(`http://localhost:3000/todos/${id}`,{
        method:"DELETE"
    })
    let data=await res.json();
    console.log(data);
    getData();
}

let deleteId = null;

function deleteTask(id){
    deleteId = id;
    let modal = new bootstrap.Modal(document.getElementById("deleteModal"));
    modal.show();
}

async function confirmDelete(){
    await fetch(`${API}/${deleteId}`,{
        method:"DELETE"
    });
    getData();
}

async function editTask(id){
    let enteredTask=prompt("enter task");
    let enteredTime =prompt("enter time");
    let obj={
        task:enteredTask,
        time:enteredTime
    }


    let res=await fetch(`http://localhost:3000/todos/${id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
    });
    let data=await res.json();
    getData();
    // console.log(data);
}

let editId = null;

function editTask(id){
    editId = id;

    let modal = new bootstrap.Modal(document.getElementById("editModal"));
    modal.show();
}

async function saveEdit(){
    let task = document.getElementById("editTaskInput").value;
    let time = document.getElementById("editTimeInput").value;

    let obj = { task, time };

    await fetch(`${API}/${editId}`,{
        method:"PUT",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify(obj)
    });

    getData();
}


function showMessage(msg){
    document.getElementById("msgText").innerText = msg;
    let modal = new bootstrap.Modal(document.getElementById("msgModal"));
    modal.show();
}

async function addTask(e){
    e.preventDefault();

    let task = document.forms.myForm.task.value;
    let time = document.forms.myForm.time.value;

    if(task === "" || time === ""){
        showMessage("Please enter valid task and time");
        return;
    }

    let obj = { task, time };

    let res = await fetch(API,{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify(obj)
    });

    getData();
}


