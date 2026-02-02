
const todoform=document.getElementById('todoform1')
const todotempleting=document.getElementById('todotempleting')
const todoinput=document.getElementById('todoinput')


let todosarr = [
  {
	todoItem: 'css',
	todoId: 'f5d19452=bf3c-446f-910e-15d9419b2b60'
  },
  {
	todoItem:'JS and Es6',
	todoId: '158d6352-0629-463d-b032-be9dfbd75c94'
  }
  
]


function createli(arr){
  let result=`<ul class="list-group">`
  arr.forEach(ele => {
    result+=`
              <li class="list-group-item d-flex justify-content-between">
                            <strong>${ele.todoItem}</strong>
                           <div>
                             <button class="btn btn-primary btn-outline">Edit</button>
                            <button class="btn btn-danger btn-outline">Remove</button>
                           </div>
                        </li>
    `
  });
  result+=`</ul> `
todotempleting.innerHTML=result;
}
createli(todosarr)


function creatId(){
  return crypto.randomUUID()
  
}

function OnsubmitHandler(eve){
eve.preventDefault()
let createobj={
  todoItem:todoinput.value,
  todoId:creatId()
}
todoform.reset() 
todosarr.unshift(createobj)
createli(todosarr)


}


 todoform.addEventListener('submit',OnsubmitHandler)

