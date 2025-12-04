var TaskManger = /** @class */ (function () {
    function TaskManger() {
        this.tasks = [];
        this.counter = 1;
    }
    TaskManger.prototype.addTask = function (title) {
        var newTask = {
            id: this.counter++,
            title: title
        };
        this.tasks.push(newTask);
        return newTask;
    };
    return TaskManger;
}());
var input = document.getElementById("taskInput");
var button = document.getElementById("add");
var list = document.getElementById("list");
var manger = new TaskManger();
button.addEventListener("click", function () {
    var text = input.value.trim();
    if (text == "")
        return;
    var task = manger.addTask(text);
    var li = document.createElement("li");
    li.textContent = "".concat(task.id, " . ").concat(task.title);
    list.appendChild(li);
    input.value = " ";
});
