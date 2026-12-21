
const formInput = document.querySelector('.form-input');

const AddStudent = () => {
    formInput.classList.remove('d-none')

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
const SubmitForm = (e) => {
    btnSave.classList.remove("btn-warning")
    btnSave.classList.add("btn-primary")
    btnSave.textContent="Save Student";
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

const Update= (button) => {
    btnSave.textContent="Update Student";
  
    btnSave.classList.add("btn-warning")
    formInput.classList.remove('d-none')
    idForm.value=button.closest('tr').children[0].textContent
    username.value=button.closest('tr').children[1].textContent
    email.value=button.closest('tr').children[2].textContent
    password.value=button.closest('tr').children[3].textContent
    button.closest('tr').remove();

    

}
const Delete=(button)=>{
  button.closest('tr').remove()
}