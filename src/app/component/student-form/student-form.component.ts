import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/model/student';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { StudentService } from 'src/app/service/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
isInEditMode:boolean=false
  editstd!:Istd
  stdArr:Array<Istd>=[]
@ViewChild('studentForm') studentForm!:NgForm
  constructor(
    private _snackbar:SnackbarService,
    private _stdservice:StudentService
  ) { }

  ngOnInit(): void {
    this.onedit()
  }


  OnSubmit(){
    if(this.studentForm.valid){
      let add_std={
        ...this.studentForm.value,
        stdid:Date.now().toString()
      }

      this._stdservice.createstd(add_std)
      .subscribe({
        next:data=>{
          this.studentForm.reset()
          this._snackbar.opensnackbar(`The student ${data.msg} is added successfully!!!`)
        }
      })
    }
  }

onedit(){
    this._stdservice.editTodosub$.subscribe({
      next:data=>{
        this.editstd=data
        this.isInEditMode=true
        this.studentForm.form.patchValue(data)
      }
    })
  }
  OnUpdateStd(){
    if(this.studentForm.valid){
      let new_obj={
        ...this.studentForm.value,
        stdid:this.editstd.stdid
      }
      this._stdservice.updatestd(new_obj)
      this.studentForm.reset()
      this.isInEditMode=false
    }
  }

}
