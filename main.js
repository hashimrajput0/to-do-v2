const add_btn = document.querySelector(".add-btn");
const task_input = document.querySelector(".task-input");
let notification = document.querySelector(".notification");

editingindex = null;

addEventListener("DOMContentLoaded", () => {
  showdata();
});

add_btn.addEventListener("click", () => {


    let task_list = JSON.parse(localStorage.getItem("task")) || [];
    let task = task_input.value;
    if (task == "") {
      notification.innerText = "FIRST ENTER TASK!!";
      return;
    }
        if (editingindex !== null) {
      
      task_list[editingindex] = task;
      localStorage.setItem("task", JSON.stringify(task_list));
      task_input.value = "";
      add_btn.innerText = "Add";
      editingindex = null;
    }
    else {
            task_list.push(task);
    localStorage.setItem("task", JSON.stringify(task_list));
    task_input.value = "";

    }
          showdata();

  });












function showdata() {
  task_list = JSON.parse(localStorage.getItem("task")) || [];
  container = document.querySelector(".notes-container");
  container.innerHTML = "";
  task_list.forEach((task, idx) => {
    let taskBox = document.createElement("div");
    let taskText = document.createElement("p");
    let buttons = document.createElement("div");
    let DeleteBtn = document.createElement("button");
    let UpdateBtn = document.createElement("button");
    DeleteBtn.innerText = "DELETE";
    UpdateBtn.innerText = "UPDATE";
    container.append(taskBox);

    taskBox.append(taskText);
    taskBox.append(buttons);
    buttons.append(DeleteBtn);
    buttons.append(UpdateBtn);
    taskText.innerText = task;
    taskBox.classList.add("task");
    DeleteBtn.classList.add("deleteBtn");
    UpdateBtn.classList.add("updateBtn");

    DeleteBtn.addEventListener("click", () => {
      task_list.splice(idx, 1);
      localStorage.setItem("task", JSON.stringify(task_list));

      showdata();
    });
    UpdateBtn.addEventListener("click", () => {
      add_btn.innerText = "UPDATE";
      task_input.value = taskText.innerText;
      editingindex = idx;
      
    });
  });
}
