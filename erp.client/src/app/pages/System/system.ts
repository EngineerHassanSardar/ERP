import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  role: string;
  status: 'Active' | 'Inactive';
  modules: string[];
  profilePicture?: string;
}

@Component({
  selector: 'app-user-role',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './system.html',
  //styleUrls: ['./system.css']
})
export class UserRoleComponent {
  users: User[] = [
    { id: 1, name: 'Admin User', username: 'admin', email: 'admin@nexus.com', phone: '03001234567', role: 'Super Admin', status: 'Active', modules: ['Dashboard', 'POS Terminal', 'Inventory', 'Purchases', 'Estimators', 'Human Resource', 'Reports'] },
    { id: 2, name: 'Ahmed Khan', username: 'ahmed', email: 'ahmed@nexus.com', phone: '03111234567', role: 'Manager', status: 'Active', modules: ['Dashboard', 'Inventory', 'Reports'] },
  ];

  showForm = false;
  editingUser: User | null = null;
  form: User = this.emptyForm();

  roles: string[] = ['Super Admin', 'Admin', 'Manager', 'Cashier / POS Operator', 'Inventory Manager', 'HR Manager', 'Accountant', 'Viewer'];

  modules: string[] = ['Dashboard', 'POS Terminal', 'Inventory', 'Purchases', 'Estimators', 'Human Resource', 'Reports'];

  emptyForm(): User {
    return {
      id: 0,
      name: '',
      username: '',
      email: '',
      phone: '',
      role: '',
      status: 'Active',
      modules: [],
      profilePicture: ''
    };
  }

  openAddForm() {
    this.editingUser = null;
    this.form = this.emptyForm();
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.form = this.emptyForm();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.form.profilePicture = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  toggleModule(module: string) {
    const idx = this.form.modules.indexOf(module);
    if (idx > -1) {
      this.form.modules.splice(idx, 1);
    } else {
      this.form.modules.push(module);
    }
  }

  saveUser() {
    if (this.editingUser) {
      const idx = this.users.findIndex(u => u.id === this.editingUser!.id);
      if (idx > -1) this.users[idx] = { ...this.form };
    } else {
      this.form.id = Date.now();
      this.users.push({ ...this.form });
    }
    this.closeForm();
  }

  editUser(user: User) {
    this.editingUser = user;
    this.form = { ...user };
    this.showForm = true;
  }

  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
  }
}
