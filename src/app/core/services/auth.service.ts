import { Injectable } from '@angular/core';
import { StudentResponse } from '../../shared/models/student.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private readonly API_URL = 'http://localhost:8080/api/students';


  
  async login(email: string, password: string): Promise<StudentResponse> {
    console.log(`[API CALL] POST ${this.API_URL}/login`, { email });
    

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'student@college.edu' && password === 'password123') {
          resolve({
            id: 1, name: 'Raj Rai', email: 'student@college.edu',
            branch: 'CSE', year: 4, cgpa: 8.5, skills: 'Java, Angular', profilePicUrl: ''
          });
        } else {
          reject(new Error('Invalid credentials. Use student@college.edu / password123'));
        }
      }, 1500);
    });
  }

  async register(studentData: any): Promise<StudentResponse> {
    console.log(`[API CALL] POST ${this.API_URL}/`, studentData);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ id: 2, ...studentData });
      }, 1500);
    });
  }
}