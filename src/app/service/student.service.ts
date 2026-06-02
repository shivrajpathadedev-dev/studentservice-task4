import { Injectable } from '@angular/core';
import { Istd, IstdRes } from '../model/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
    editTodosub$:Subject<Istd>=new Subject()

StudentArr:Array<Istd>= [
  {
    fname: 'Rahul',
    lname: 'Sharma',
    email: 'rahul.sharma@gmail.com',
    stdid: '1001'
  },
  {
    fname: 'Priya',
    lname: 'Patil',
    email: 'priya.patil@gmail.com',
    stdid: '1002'
  },
  {
    fname: 'Amit',
    lname: 'Kumar',
    email: 'amit.kumar@gmail.com',
    stdid: '1003'
  },
  {
    fname: 'Sneha',
    lname: 'Joshi',
    email: 'sneha.joshi@gmail.com',
    stdid: '1004'
  },
  {
    fname: 'Rohan',
    lname: 'Deshmukh',
    email: 'rohan.deshmukh@gmail.com',
    stdid: '1005'
  }
];
  constructor() { }

  fetchStd():Observable<Istd[]>{
    return of(this.StudentArr)
  }

  createstd(std:Istd):Observable<IstdRes>{
   this.StudentArr.push(std)
    let res={
      msg:'',
      data:std
    }
    return of(res)
  }

   removestd(remove:string): Observable<IstdRes> {
  let get_index = this.StudentArr.findIndex(t => t.stdid === remove);
  let removestd = this.StudentArr.splice(get_index, 1);

  return of({
    msg: `The student ${removestd[0].fname} is removed successfully!!!`,
    data: removestd[0]
  });
}


  updatestd(updatestd:Istd){
    let get_Index=this.StudentArr.findIndex(t=>t.stdid===updatestd.stdid)
    this.StudentArr[get_Index]=updatestd

    return of({
      msg:`the student ${updatestd.fname} is updated successfully!!!`,
      data:updatestd
    })
  }
}
