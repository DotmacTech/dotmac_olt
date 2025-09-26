import React, { useState } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Separator } from "../../components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

// Define types for our data
interface User {
  id: number;
  name: string;
  role: string;
  roleColor: string;
  mac: string;
  location: string;
  pon: string;
  created: string;
}

interface NavItem {
  name: string;
  icon: string;
  active?: boolean;
}

export const AdminDashboard = (): React.ReactNode => {
  const users: User[] = [
    {
      id: 1,
      name: "John Doe",
      role: "Admin",
      roleColor: "blue",
      mac: "00:1A:2B:3C:4D:5E",
      location: "Head Office (North Zone)",
      pon: "OLT-North-01 P1/1/1",
      created: "Apr 01, 2025",
    },
    {
      id: 2,
      name: "Sarah Adams",
      role: "Tech",
      roleColor: "green",
      mac: "00:2C:3D:4E:5F:6G",
      location: "Smith Residence (East Zone)",
      pon: "OLT-East-01 P1/1/2",
      created: "Mar 15, 2025",
    },
    {
      id: 3,
      name: "Tom Wilson",
      role: "Tech",
      roleColor: "green",
      mac: "00:3D:4E:5F:6G:7H",
      location: "Clark Building (West Zone)",
      pon: "OLT-West-05 P2/1/1",
      created: "Mar 10, 2025",
    },
    {
      id: 4,
      name: "Maria Rodriguez",
      role: "Tech",
      roleColor: "green",
      mac: "00:4E:5F:6G:7H:8I",
      location: "Johnson Home (East Zone)",
      pon: "OLT-East-01 P1/2/2",
      created: "Feb 28, 2025",
    },
    {
      id: 5,
      name: "Alex Johnson",
      role: "User",
      roleColor: "red",
      mac: "00:5F:6G:7H:8I:9J",
      location: "Taylor House (West Zone)",
      pon: "OLT-West-05 P2/1/2",
      created: "Feb 22, 2025",
    },
  ];

  const navItems: NavItem[] = [
    { name: "Dashboard", icon: "/vector-116.svg" },
    { name: "Customers", icon: "/vector-21.svg" },
    { name: "Admin", icon: "/vector-135.svg", active: true },
    { name: "OLT Management", icon: "/vector-135.svg" },
    { name: "ONT Management", icon: "/vector-135.svg" },
    { name: "Network Maps", icon: "/vector-145.svg" },
    { name: "Reports", icon: "/vector-144.svg" },
    { name: "Settings", icon: "/vector-21.svg" },
  ];

  // Added state for filtered users
  const [filteredUsers, setFilteredUsers] = useState<User[]>(users);

  // Function to get badge colors safely
const getBadgeClassName = (roleColor: string): string => {
    if (roleColor === "blue") return "bg-blue-100 text-blue-600";
    if (roleColor === "green") return "bg-green-100 text-green-600";
    if (roleColor === "red") return "bg-red-100 text-red-600";
    return "bg-white text-black";
  };

  return (
    <div className="bg-slate-50 flex flex-row justify-center w-full min-h-screen">
      <div className="w-full max-w-screen-xl relative flex">
        {/* Sidebar */}
        <aside className="w-60 bg-gradient-to-b from-blue-700 to-slate-900 flex flex-col fixed h-screen">
          {/* Logo */}
          <div className="h-20 flex items-center px-7">
            <div className="w-11 h-11 bg-blue-500 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white transform rotate-45"></div>
            </div>
            <div className="ml-3 font-bold text-white text-xl">DOTMAC</div>
          </div>

          <Separator className="bg-white/20" />

          {/* Navigation */}
          <nav className="flex flex-col py-4">
            {navItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center px-6 py-3 ${
                  item.active ? "bg-blue-800/50" : ""
                } hover:bg-blue-800/30 cursor-pointer`}
              >
                <img className="w-5 h-5" alt={item.name} src={item.icon} />
                <span
                  className={`ml-8 text-white text-[15px] ${
                    item.active ? "font-medium" : "font-normal"
                  }`}
                >
                  {item.name}
                </span>
              </div>
            ))}
          </nav>

          {/* User profile */}
          <div className="mt-auto">
            <Separator className="bg-white/20" />
            <div className="p-5 flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div className="ml-3">
                <div className="text-white text-sm font-bold">John Doe</div>
                <div className="text-slate-400 text-xs">Administrator</div>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Button
                variant="outline"
                className="w-full text-white border-white/30 hover:bg-blue-800/50"
              >
                Log Out
              </Button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 ml-60">
          {/* Header */}
          <header className="h-[60px] bg-white border-b border border-0 flex items-center justify-between px-10 sticky top-0 z-10">
            <div className="relative w-[300px]">
              <Input
                className="pl-9 bg-slate-100 border-0 text-slate-400 text-xs"
                placeholder="Search users, devices..."
              />
              <img
                className="absolute w-4 h-4 top-[10px] left-3"
                alt="Search"
                src="/vector-21.svg"
              />
            </div>

            <div className="flex items-center space-x-4">
              <Button
                size="icon"
                variant="ghost"
                className="rounded-full relative"
              >
                <img
                  className="w-3.5 h-3.5"
                  alt="Notifications"
                  src="/vector-21.svg"
                />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              <Button size="icon" variant="ghost" className="rounded-full">
                <img
                  className="w-3.5 h-3.5"
                  alt="Messages"
                  src="/vector-11.svg"
                />
              </Button>
              <Button size="icon" variant="ghost" className="rounded-full">
                <span className="text-slate-500">?</span>
              </Button>
            </div>
          </header>

          {/* Content area */}
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-[22px] font-bold text-slate-900">
                  Administration Panel
                </h1>
                <p className="text-sm text-slate-500">
                  Manage users, devices, locations and network configurations
                </p>
              </div>
              <div className="flex space-x-4">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Add New User
                </Button>
                <Button variant="outline">Export</Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg p-2 mb-4">
              <div className="flex space-x-2">
                <Button
                  variant="default"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Users
                </Button>
                <Button variant="ghost">Devices</Button>
                <Button variant="ghost">Locations</Button>
                <Button variant="ghost">PONs</Button>
                <Button variant="ghost">Permissions</Button>
              </div>
            </div>

            {/* Filters */}
            <Card className="mb-4">
              <div className="p-4 flex items-center space-x-4">
                <span className="font-bold text-xs text-slate-900">
                  Filter By:
                </span>

                <Select defaultValue="any">
                  <SelectTrigger className="w-[150px] text-xs border-0">
                    <span className="text-slate-500 mr-2">Role</span>
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="tech">Tech</SelectItem>
                    <SelectItem value="user">User</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="active">
                  <SelectTrigger className="w-[150px] text-xs border-0">
                    <span className="text-slate-500 mr-2">Status</span>
                    <SelectValue placeholder="Active" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>

                <Select defaultValue="any">
                  <SelectTrigger className="w-[150px] text-xs border-0">
                    <span className="text-slate-500 mr-2">Created</span>
                    <SelectValue placeholder="Any date" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any date</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This week</SelectItem>
                    <SelectItem value="month">This month</SelectItem>
                  </SelectContent>
                </Select>

                <Button size="sm" className="text-xs">
                  Apply
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  Reset
                </Button>

                <div className="relative ml-auto">
                  <Input
                    className="pl-8 text-xs w-[170px]"
                    placeholder="Search"
                  />
                  <img
                    className="absolute w-3 h-3 top-[10px] left-3"
                    alt="Search"
                    src="/vector-21.svg"
                  />
                </div>
              </div>
            </Card>

            {/* Users table */}
            <div className="bg-white rounded-lg border border-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="text-xs font-bold text-slate-500">
                      NAME
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      ROLE
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      SN/MAC
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      LOCATION
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      PON
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      CREATED
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      ACTION
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user, index) => (
                    <TableRow
                      key={user.id}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <TableCell className="text-xs text-slate-900">
                        {user.name}
                      </TableCell>
                      <TableCell>
                        <Badge className={getBadgeClassName(user.roleColor)}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {user.mac}
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {user.location}
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {user.pon}
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {user.created}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[11px] text-blue-500 hover:text-blue-600"
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-6 text-[11px] text-red-500 hover:text-red-600"
                          >
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Footer */}
            <footer className="mt-4 text-center">
              <span className="text-[10px] text-slate-500">
                © 2025 DOTMAC Network Management System v4.2.1
              </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};