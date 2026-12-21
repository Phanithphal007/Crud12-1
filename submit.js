
const formInput = document.querySelector('.form-input');

const AddStudent = () => {
    formInput.classList.remove('d-none')
     btnSave.classList.remove("btn-warning")
    btnSave.classList.add("btn-primary")
    btnSave.textContent="Save Student";

}
const closeForm = () => {
    formInput.classList.add('d-none')
}
const idForm = document.querySelector('.idForm')
const username = document.querySelector('.username');
const email = document.querySelector('.email');
const password = document.querySelector('.password');
const tableRow = document.querySelector('.tableRow');
const  btnSave=document.querySelector('.btn-save')
let RowTable=null;
const Update= (button) => {
     btnSave.classList.remove("btn-primary")
    btnSave.classList.add("btn-warning")
    btnSave.textContent="Update Student";
    RowTable=button.closest('tr')
    formInput.classList.remove('d-none')
    idForm.value=button.closest('tr').children[0].textContent
    username.value=button.closest('tr').children[1].textContent
    email.value=button.closest('tr').children[2].textContent
    password.value=button.closest('tr').children[3].textContent
    console.log(RowTable)
    

}
const SubmitForm = (e) => {
   if(RowTable !== null){
     e.preventDefault()
   
   
    RowTable.children[0].textContent=idForm.value
    RowTable.children[1].textContent=username.value
    RowTable.children[2].textContent=email.value
    RowTable.children[3].textContent=password.value
    RowTable=null;
    
   }else{
 
    e.preventDefault();
    
    let arrayTable = [];
    let obj = {
        re_id: idForm.value,
        re_name: username.value,
        re_em: email.value,
        re_pw: password.value
    }
    arrayTable.push(obj)

    arrayTable.forEach((row) => {
        let tr = `
         <tr >
                        <td >${row.re_id}</td>
                        <td >${row.re_name}</td>
                        <td >${row.re_em}</td>
                        <td >${row.re_pw}</td>
                        <td class="d-flex justify-content-center gap-4">
                            <button onclick="Update(this)"  class="btn btn-warning">Update</button>
                            <button onclick="Delete(this)" class="btn btn-danger">Delete</button>
                        </td>
         </tr>
                    
      `
        tableRow.innerHTML = tableRow.innerHTML + tr;
    })
    formInput.reset()
   }
}



const Delete=(button)=>{
  button.closest('tr').remove()
}