import { useState } from "react";
import TaskForm from "./TaskForm";

type taskDetailsProps = {
  title: string;
  load: number;
  reps: number;
  description: string;
  id: string;
  createdAt: string;
};

const TaskDetails = (props: taskDetailsProps) => {
const [isEditVisible, setIsEditVisible] = useState<boolean>(false);


    const onDeleteButtonClick = (id: string) => {
const confirmed = confirm("Are you sure?");
if (confirmed) {
    fetch(`http://localhost:4000/tasks/${id}`, 
       { method: "DELETE" }
    )
    .then(res => res.json())
.then((data) => {
    if (data.error) {
        alert(data.error)
    } else {
        alert("Task deleted");
        window.location.reload();
    }
})
.catch((error) => {
   console.error("error deleting task", error)
})
}

    }
const onEditButtonClick = (id: string) => {
setIsEditVisible(prev => !prev)
}

  return (
    <div className="task-details">
        {!isEditVisible && (
            <>
      <h4>{props.title}</h4>
      <p>{props.description}</p>
      <p>Level: {props.load}</p>
      <p>Pasikortojimai: {props.reps}</p>
      <p>Sukurimo data: { new Date(props.createdAt).toLocaleString()}</p>
      <button onClick={() => onDeleteButtonClick(props.id)}>Delete</button>
         
            </>
        )}
        { isEditVisible && <TaskForm action="edit" task={props}/>}
           <button onClick={() => onEditButtonClick(props.id)}>Edit</button>
           {isEditVisible && 'cancel'}
           {!isEditVisible && 'edit'}

    </div>
  );
};
export default TaskDetails;
