import { Injectable } from '@angular/core';
import { Firestore, addDoc, collection } from '@angular/fire/firestore';


@Injectable({
  providedIn: 'root',
})
export class ContactService {

  constructor(private firestore: Firestore) {}

  saveContact(data: any) {
    const contactsRef = collection(this.firestore, 'contacts');
    return addDoc(contactsRef, data);
  }
}
