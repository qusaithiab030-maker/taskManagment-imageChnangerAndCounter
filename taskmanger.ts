interface ITask
{

    id: number,
    title: string;

}


class TaskManger
{
    private tasks: ITask[] =[];
    private counter = 1;

    addTask (title: string)
    {
        const newTask: ITask = {
            id: this.counter++,
            title: title
        };

        this.tasks.push(newTask);
        return newTask;
    }
}

const input = document.getElementById("taskInput") as HTMLInputElement;
const button = document.getElementById("add") as HTMLInputElement;
const list = document.getElementById("list") as HTMLInputElement;

const manger = new TaskManger();

button.addEventListener("click", ()=>{
    const text = input.value.trim();

    if(text == "") return;

    const task = manger.addTask(text);

    const li = document.createElement("li");
    li.textContent = `${task.id} . ${task.title}`;
    list.appendChild(li);
    input.value=" ";
});