import{AbstractControl,  ValidationErrors,  ValidatorFn}from'@angular/forms'
export function passwordMatchValidator(pwd:string,cpwd:string):ValidatorFn
{
return (formGroup:AbstractControl):ValidationErrors|null=>{
    const password=formGroup.get(pwd)?.value;
    const confirmPassword=formGroup.get(cpwd)?.value;
    if(password&&confirmPassword&&password!==confirmPassword)
    {
        formGroup.get(cpwd)?.setErrors({passwordMismatch:true});
        return {passwordMismatch:true};
    }else if(formGroup.get(pwd)?.touched){
        formGroup.get(cpwd)?.setErrors(null);
        return null;
    }
    else{
        return null;
    }
};
}