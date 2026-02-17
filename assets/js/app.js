
const Templeting=document.getElementById('todolist')
const formsubmit=document.getElementById('formtodo')
const inputvalue=document.getElementById('inputtodo')
const addtodobtn=document.getElementById('addtodo')
const updatetodobtn=document.getElementById('updatetodo')


let todoArr = [
    {
        todoItem: "html",
        todoId: "1"
    },
    {
        todoItem: "css",
        todoId: "2"
    }
]


function newid(){
 return crypto.randomUUID()
}



function Templetinglist(Tem){
  let result=`<ul class="list-group">`
  Tem.forEach(ele => {
    result+=`
    

     <li id="${ele.todoId}" class="list-group-item d-flex justify-content-between"><strong>${ele.todoItem}</strong>

                            <div>
                                <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-info" role="button"></i>
                                <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>

                           </li>
    
    `
  });
  result+=`</ul>`
  Templeting.innerHTML=result;
}

Templetinglist(todoArr)





function onsubmit(eve){

eve.preventDefault()

let newobject={
  todoItem:inputvalue.value,
  todoId:newid()
}

formsubmit.reset()


todoArr.push(newobject)



let li=document.createElement('li')
li.className="list-group-item d-flex justify-content-between"
li.id=newobject.todoId
li.innerHTML=`
                    <strong>${newobject.todoItem}</strong>
                            <div>
                                <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-info" role="button"></i>
                                <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                            </div>
`

let ul=document.querySelector('#todolist ul')
ul.append(li)
}



function onRemove(eve){
let ConfirmRemove=confirm('Your Sure To Remove !!!')
  
if(ConfirmRemove){

let GetLi=eve.closest('li').id

let removeid=todoArr.findIndex(para=>para.todoId===GetLi)

todoArr.splice(removeid,1)

Templetinglist(todoArr)


Swal.fire({
  title:'Removed Successfully',
  icon:'success',
  timer:800,
})

}else{
  Swal.fire({
    title:'Something Wrong',
    icon:'error',
    timer:800,
  })
}
}



let EditID
function onEdit(eve){

   EditID=eve.closest('li').id

  let GetFindobj= todoArr.find(a=> a.todoId===EditID)
  inputvalue.value=GetFindobj.todoItem

  addtodobtn.classList.add('d-none')
  updatetodobtn.classList.remove('d-none')

}


function OnUpdateForm (){

  let UpdatedObj={
    todoItem:inputvalue.value,
       todoId:EditID
  }
 


  let GetIndex=todoArr.findIndex(para=>para.todoId===UpdatedObj.todoId)
  todoArr[GetIndex]=UpdatedObj

let li=document.getElementById(EditID).firstElementChild
li.innerText=UpdatedObj.todoItem

formsubmit.reset()

  updatetodobtn.classList.add('d-none')
  addtodobtn.classList.remove('d-none')

}





formsubmit.addEventListener('submit',onsubmit)
updatetodobtn.addEventListener('click',OnUpdateForm)