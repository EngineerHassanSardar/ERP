import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Activity {
  id: number;
  userName: string;
  userEmail: string;
  role: string;
  action: 'Login' | 'Logout';
  time: string;
  uniqueId: string;   // ⬅️ IP ki jagah Unique ID
  device: string;
  status: 'Success' | 'Failed';
}

@Component({
  selector: 'app-activity-log',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="p-6">

      <!-- Page Header -->
      <div class="flex items-start justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Activity Log</h1>
          <p class="text-sm text-slate-500 mt-1">Track user login and logout history</p>
        </div>

        <!-- Filters -->
        <div class="flex items-center gap-3">
          <select [(ngModel)]="filterAction"
                  class="px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500">
            <option value="all">All Actions</option>
            <option value="Login">Login</option>
            <option value="Logout">Logout</option>
          </select>

          <input type="text" [(ngModel)]="searchQuery" placeholder="Search user..."
                 class="px-3 py-2 border border-slate-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-48">
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs text-slate-500 font-medium">Total Logins</p>
              <p class="text-2xl font-bold text-slate-900 mt-1">{{ totalLogins }}</p>
            </div>
            <div class="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <i class="fa-solid fa-right-to-bracket text-green-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs text-slate-500 font-medium">Total Logouts</p>
              <p class="text-2xl font-bold text-slate-900 mt-1">{{ totalLogouts }}</p>
            </div>
            <div class="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <i class="fa-solid fa-right-from-bracket text-red-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-xs text-slate-500 font-medium">Active Users</p>
              <p class="text-2xl font-bold text-slate-900 mt-1">{{ activeUsers }}</p>
            </div>
            <div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <i class="fa-solid fa-users text-blue-600"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Activity Table -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-slate-50 border-b border-slate-200">
            <tr>
              <th class="text-left px-4 py-3 font-semibold text-slate-600">User</th>
              <th class="text-left px-4 py-3 font-semibold text-slate-600">Role</th>
              <th class="text-left px-4 py-3 font-semibold text-slate-600">Action</th>
              <th class="text-left px-4 py-3 font-semibold text-slate-600">Date & Time</th>
              <th class="text-left px-4 py-3 font-semibold text-slate-600">Unique ID</th>   <!-- ⬅️ Naya -->
              <th class="text-left px-4 py-3 font-semibold text-slate-600">Device</th>
              <th class="text-left px-4 py-3 font-semibold text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let a of filteredActivities" class="border-b border-slate-100 hover:bg-slate-50">
              <td class="px-4 py-3">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                    {{ a.userName.charAt(0) }}
                  </div>
                  <div>
                    <p class="font-medium text-slate-800">{{ a.userName }}</p>
                    <p class="text-xs text-slate-400">{{ a.userEmail }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-3 text-slate-600">{{ a.role }}</td>
              <td class="px-4 py-3">
                <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium"
                      [ngClass]="a.action === 'Login' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
                  <i class="fa-solid" [ngClass]="a.action === 'Login' ? 'fa-right-to-bracket' : 'fa-right-from-bracket'"></i>
                  {{ a.action }}
                </span>
              </td>
              <td class="px-4 py-3 text-slate-600">{{ a.time }}</td>
              <td class="px-4 py-3 text-slate-600 font-mono text-xs">{{ a.uniqueId }}</td>   <!-- ⬅️ Naya -->
              <td class="px-4 py-3 text-slate-600">{{ a.device }}</td>
              <td class="px-4 py-3">
                <span class="px-2 py-0.5 rounded-full text-xs font-medium"
                      [ngClass]="a.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                  {{ a.status }}
                </span>
              </td>
            </tr>

            <tr *ngIf="filteredActivities.length === 0">
              <td colspan="7" class="px-4 py-8 text-center text-slate-400 text-sm">
                No activity found
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  `
})
export class ActivityLogComponent implements OnInit {
  filterAction: 'all' | 'Login' | 'Logout' = 'all';
  searchQuery = '';

  activities: Activity[] = [];

  ngOnInit(): void {
    const stored = localStorage.getItem('activityLog');
    if (stored) {
      this.activities = JSON.parse(stored);
    } else {
      // Demo data — har user ka unique ID
      this.activities = [
        { id: 1, userName: 'Admin User', userEmail: 'admin@nexus.com', role: 'Super Admin', action: 'Login', time: '2026-12-28 11:20 AM', uniqueId: 'USR-ADM-001', device: 'Windows / Chrome', status: 'Success' },
        { id: 2, userName: 'Ahmed Khan', userEmail: 'ahmed@nexus.com', role: 'Manager', action: 'Login', time: '2026-12-28 10:45 AM', uniqueId: 'USR-MGR-002', device: 'Windows / Edge', status: 'Success' },
        { id: 3, userName: 'Ahmed Khan', userEmail: 'ahmed@nexus.com', role: 'Manager', action: 'Logout', time: '2026-12-28 11:05 AM', uniqueId: 'USR-MGR-002', device: 'Windows / Edge', status: 'Success' },
        { id: 4, userName: 'Admin User', userEmail: 'admin@nexus.com', role: 'Super Admin', action: 'Logout', time: '2026-12-27 06:30 PM', uniqueId: 'USR-ADM-001', device: 'Windows / Chrome', status: 'Success' },
      ];
      localStorage.setItem('activityLog', JSON.stringify(this.activities));
    }
  }

  get filteredActivities(): Activity[] {
    let list = this.activities;

    if (this.filterAction !== 'all') {
      list = list.filter(a => a.action === this.filterAction);
    }

    const q = this.searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(a =>
        a.userName.toLowerCase().includes(q) ||
        a.userEmail.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.uniqueId.toLowerCase().includes(q)
      );
    }

    return list;
  }

  get totalLogins(): number {
    return this.activities.filter(a => a.action === 'Login').length;
  }

  get totalLogouts(): number {
    return this.activities.filter(a => a.action === 'Logout').length;
  }

  get activeUsers(): number {
    const activeSet = new Set<string>();
    this.activities.forEach(a => {
      if (a.action === 'Login') activeSet.add(a.userName);
      if (a.action === 'Logout') activeSet.delete(a.userName);
    });
    return activeSet.size;
  }
}
