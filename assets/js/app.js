const Templeting=document.getElementById('TodoTem')
const SubmitForm=document.getElementById('FormTodo')
const InputValue=document.getElementById('TodoValue')
const Addbtn=document.getElementById('Addtodo')
const Updatbtn=document.getElementById('Updatetodo')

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


function CreateID(){
    return crypto.randomUUID()
}


function Templetinglist(arr){
    let result=`<ul class="list-group">`
    arr.forEach(ele => {
        result+=`
              <li id="${ele.todoId}"  class="list-group-item d-flex justify-content-between">
                            <strong>${ele.todoItem}</strong>

                            <div>
                                <i onclick="Edit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                                <i onclick="Remove(this)" class="fa-solid fa-delete-left fa-2x text-danger  " role="button"></i>
                            </div>
                        </li>

        `
    });
    result+=`</ul>`
    Templeting.innerHTML=result;
}
Templetinglist(todoArr)



function OnSumbitFormValue(eve){
  eve.preventDefault()

  let NewObj={
    todoItem:InputValue.value,
    todoId:CreateID()
  }

SubmitForm.reset()

todoArr.push(NewObj)




let li=document.createElement('li')
li.className='list-group-item d-flex justify-content-between'
li.id=NewObj.todoId
li.innerHTML=`

                      <strong>${NewObj.todoItem}</strong>

                            <div>
                                <i onclick="Edit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                                <i onclick="Remove(this)" class="fa-solid fa-delete-left fa-2x text-danger  " role="button"></i>
                            </div>

`
let ul=document.querySelector('#TodoTem ul')
ul.append(li)

}

function Remove(eve){
    let LiID=eve.closest('li').id
    let confirmremove=confirm(`You Are Sure To Remove ${LiID} !!!`)
    
    if(confirmremove){
        let GetIndex=  todoArr.findIndex(para=>para.todoId===LiID)
        todoArr.splice(GetIndex,1)
         eve.closest('li').remove()


         Swal.fire({
            title:'Successfully Removed',
            icon:'success',
            timer:800

         })
    }else{
        Swal.fire({
            title:'Something Wrong',
            icon:'error',
            timer:800
        })
    }
}



let Editid
function Edit(eve){
   Editid=eve.closest('li').id
   let Findobj=todoArr.find(para=>para.todoId===Editid)
   InputValue.value=Findobj.todoItem


Addbtn.classList.add('d-none')
Updatbtn.classList.remove('d-none')
}



function OnUpdateForm(){

    let UpdatedObj={
        todoItem:InputValue.value,
        todoId:Editid
    }
    
let FindArr=todoArr.findIndex(para=>para.todoId===UpdatedObj.todoId)
todoArr[FindArr]=UpdatedObj

let li=document.getElementById(Editid).firstElementChild
li.innerText=UpdatedObj.todoItem

SubmitForm.reset()

Addbtn.classList.remove('d-none')
Updatbtn.classList.add('d-none')

}




SubmitForm.addEventListener('submit',OnSumbitFormValue)
Updatbtn.addEventListener('click',OnUpdateForm)