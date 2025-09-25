### Notes App

Live Demo: https://notes-app-frontend-three-xi.vercel.app/

A modern, multi-tenant Notes Application with Free and Pro plans, built with React.js (frontend) and Node.js/Express + MongoDB (backend). Users can create, edit, and view notes, with plan-based restrictions.

## Features

User Authentication: Sign up, login, and secure access with JWT.

Role-Based Access: Admin and Member roles with tenant-based isolation.

Multi-Tenant Support: Supports multiple tenants (e.g., Acme, Globex) with strict data separation.

## Notes Management:

Free users: Up to 3 notes.

Pro users: Unlimited notes.

Upgrade Plans: Admins can upgrade tenants to Pro plan.

Sidebar Dashboard: Displays email, role, tenant name, with options for navigation.

Responsive UI: Works on desktops, tablets, and mobile devices.

## Technologies Used

Frontend: React.js, Tailwind CSS, React Router, Axios, SweetAlert2.

Backend: Node.js, Express.js, MongoDB, Mongoose.

Authentication: JWT, bcryptjs for password hashing.

Deployment: Frontend hosted on Vercel, backend on 
(https://notes-app-backend-sandy.vercel.app/).