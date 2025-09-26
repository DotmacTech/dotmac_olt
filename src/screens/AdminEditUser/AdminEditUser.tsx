import React, { useState } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Checkbox } from "../../components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from"../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";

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

interface Permission {
  id: string;
  label: string;
  checked: boolean;
}

export const AdminEditUser = (): React.ReactNode => {
  // User data for the table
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
    {
      id: 6,
      name: "David Martinez",
      role: "User",
      roleColor: "red",
      mac: "00:6G:7H:8I:9J:0K",
      location: "Davis Apartment (West Zone)",
      pon: "OLT-West-05 P2/2/1",
      created: "Feb 15, 2025",
    },
    {
      id: 7,
      name: "Emma Wilson",
      role: "User",
      roleColor: "red",
      mac: "00:7H:8I:9J:0K:1L",
      location: "Miller House (North Zone)",
      pon: "OLT-North-03 P3/1/1",
      created: "Feb 10, 2025",
    },
    {
      id: 8,
      name: "Robert Chen",
      role: "User",
      roleColor: "red",
      mac: "00:8I:9J:0K:1L:2M",
      location: "Anderson Office (South Zone)",
      pon: "OLT-South-02 P4/1/1",
      created: "Feb 05, 2025",
    },
    {
      id: 9,
      name: "Linda Parker",
      role: "User",
      roleColor: "red",
      mac: "00:9J:0K:1L:2M:3N",
      location: "Clark Building (South Zone)",
      pon: "OLT-South-02 P4/1/2",
      created: "Jan 28, 2025",
    },
  ];

  // Navigation items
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

  // Permission checkboxes
  const permissions: Permission[] = [
    { id: "user-management", label: "User Management", checked: true },
    { id: "network-config", label: "Network Configuration", checked: true },
    { id: "reporting", label: "Reporting", checked: true },
    { id: "device-management", label: "Device Management", checked: true },
    { id: "diagnostics", label: "Diagnostics", checked: true },
    { id: "billing", label: "Billing Management", checked: false },
  ];

  // State management for filtered users
  const [filteredUsers, setFilteredUsers] = useState(users);
// Function to get badge colors safely
const getBadgeClassName = (roleColor: string): string => {
    if (roleColor === "blue") return "bg-blue-100 text-blue-600";
    if (roleColor === "green") return "bg-green-100 text-green-600";
    if (roleColor === "red") return "bg-red-100 text-red-600";
    return "bg-white text-black";
  };


  return (
    <div className="bg-transparent flex flex-row justify-center w-full">
      <div className="w-full max-w-screen-xl h-screen relative">
        {/* Sidebar */}
        <aside className="absolute w-60 h-full top-0 left-0 bg-blue-600 flex flex-col">
          {/* Logo */}
          <div className="h-20 flex items-center px-7">
            <img className="w-11 h-11" alt="Logo" src="/vector-6.svg" />
            <div className="ml-3 font-bold text-white text-xl">DOTMAC</div>
          </div>

          <Separator className="bg-white/20" />

          {/* Navigation */}
          <nav className="flex flex-col py-4">
            {navItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center px-6 py-3 ${item.active ? "bg-blue-700" : ""}`}
              >
                <img className="w-5 h-5" alt={item.name} src={item.icon} />
                <span
                  className={`ml-8 text-white text-[15px] ${item.active ? "font-medium" : "font-normal"}`}
                >
                  {item.name}
                </span>
              </div>
            ))}
          </nav>

          {/* User profile */}
          <div className="mt-auto h-[100px] flex items-center p-5 border-t border-white/20">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
              JD
            </div>
            <div className="ml-5">
              <div className="text-white text-sm font-bold">John Doe</div>
              <div className="text-slate-400 text-xs">Administrator</div>
            </div>
          </div>

          <Button
            variant="outline"
            className="mx-10 mb-5 text-white border-white/30 hover:bg-blue-700"
          >
            Log Out
          </Button>
        </aside>

        {/* Main content */}
        <main className="absolute w-full pl-60 h-screen">
          {/* Header */}
          <header className="h-[60px] bg-white border-b border border-0 flex items-center justify-between px-10">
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
              <Button size="icon" variant="ghost" className="rounded-full">
                <img
                  className="w-3.5 h-3.5"
                  alt="Notifications"
                  src="/vector-21.svg"
                />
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
          <div className="p-10 bg-white h-[calc(100%-75px)]">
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
            <Tabs defaultValue="users" className="mb-4">
              <TabsList className="bg-slate-200">
                <TabsTrigger
                  value="users"
                  className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  Users
                </TabsTrigger>
                <TabsTrigger value="devices">Devices</TabsTrigger>
                <TabsTrigger value="locations">Locations</TabsTrigger>
                <TabsTrigger value="pons">PONs</TabsTrigger>
                <TabsTrigger value="permissions">Permissions</TabsTrigger>
              </TabsList>

              <TabsContent value="users" className="mt-4">
                {/* Filters */}
                <Card className="mb-4">
                  <CardContent className="p-4 flex items-center space-x-4">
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
                  </CardContent>
                </Card>

                {/* Users table */}
                <div className="border border-0 rounded-md">
                  <Table>
                    <TableHeader className="bg-slate-100">
                      <TableRow>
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
                      {filteredUsers.map((user) => (
                        <TableRow key={user.id} className="h-[51px]">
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

                {/* Pagination */}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-slate-500">
                    Showing 1-9 of 156 users
                  </span>

                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>
                          1
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">2</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">16</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </TabsContent>
            </Tabs>

            {/* Edit User Dialog */}
            <Dialog defaultOpen>
              <DialogContent className="max-w-[700px] border border-0">
                <DialogHeader>
                  <DialogTitle className="text-base font-bold text-slate-900">
                    Edit User
                  </DialogTitle>
                </DialogHeader>

                <Separator className="bg-slate-200" />

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        Name:
                      </label>
                      <Input
                        defaultValue="John Doe"
                        className="text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        Email:
                      </label>
                      <Input
                        defaultValue="john.doe@example.com"
                        className="text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        Role:
                      </label>
                      <Select defaultValue="admin">
                        <SelectTrigger className="text-xs border-0">
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Administrator</SelectItem>
                          <SelectItem value="tech">Technician</SelectItem>
                          <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        Status:
                      </label>
                      <Select defaultValue="active">
                        <SelectTrigger className="text-xs border-0">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        SN/MAC:
                      </label>
                      <Input
                        defaultValue="00:1A:2B:3C:4D:5E"
                        className="text-xs text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        Location:
                      </label>
                      <Select defaultValue="north">
                        <SelectTrigger className="text-xs border-0">
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="north">
                            Head Office (North Zone)
                          </SelectItem>
                          <SelectItem value="east">East Zone</SelectItem>
                          <SelectItem value="west">West Zone</SelectItem>
                          <SelectItem value="south">South Zone</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        PON:
                      </label>
                      <Select defaultValue="north-01">
                        <SelectTrigger className="text-xs border-0">
                          <SelectValue placeholder="Select PON" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="north-01">
                            OLT-North-01 P1/1/1
                          </SelectItem>
                          <SelectItem value="east-01">
                            OLT-East-01 P1/1/2
                          </SelectItem>
                          <SelectItem value="west-05">
                            OLT-West-05 P2/1/1
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 block mb-2">
                        Last Login:
                      </label>
                      <Input
                        defaultValue="Apr 09, 2025 11:23:45"
                        className="text-xs text-slate-900"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="text-xs font-bold text-slate-500 block mb-2">
                    Permissions:
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {permissions.map((permission) => (
                      <div
                        key={permission.id}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={permission.id}
                          defaultChecked={permission.checked}
                        />
                        <label
                          htmlFor={permission.id}
                          className="text-xs text-slate-900"
                        >
                          {permission.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4 mt-4">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Save Changes
                  </Button>
                  <Button variant="outline">Reset</Button>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Footer */}
          <footer className="h-[15px] bg-slate-100 flex items-center justify-center">
            <span className="text-[10px] text-slate-500">
              © 2025 DOTMAC Network Management System v4.2.1
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
};