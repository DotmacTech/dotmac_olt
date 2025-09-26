import React, { useState, useEffect } from "react";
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
interface Log {
  id: number;
  user: string;
  role: string;
  mac: string;
  location: string;
  pon: string;
  date: string;
}

interface NavItem {
  name: string;
  icon: string;
  active?: boolean;
}

export const NetworkReports = (): React.ReactNode => {
  const logs: Log[] = [
    {
      id: 1,
      user: "John Doe",
      role: "Admin",
      mac: "00:1A:2B:3C:4D:5E",
      location: "Smith-Residence (East Zone)",
      pon: "OLT-East-01 P1/1/1",
      date: "Apr 09, 2025",
    },
    {
      id: 2,
      user: "Sarah Adams",
      role: "Tech",
      mac: "00:2C:3D:4E:5F:6G",
      location: "Johnson-Home (East Zone)",
      pon: "OLT-East-01 P1/1/2",
      date: "Apr 09, 2025",
    },
    {
      id: 3,
      user: "Tom Wilson",
      role: "Tech",
      mac: "00:3D:4E:5F:6G:7H",
      location: "Brown-Apartment (East Zone)",
      pon: "OLT-East-01 P1/2/1",
      date: "Apr 09, 2025",
    },
    {
      id: 4,
      user: "John Doe",
      role: "Admin",
      mac: "00:4E:5F:6G:7H:8I",
      location: "Wilson-Residence (East Zone)",
      pon: "OLT-East-01 P1/2/2",
      date: "Apr 09, 2025",
    },
    {
      id: 5,
      user: "Maria Rodriguez",
      role: "Tech",
      mac: "00:5F:6G:7H:8I:9J",
      location: "Taylor-House (West Zone)",
      pon: "OLT-West-05 P2/1/1",
      date: "Apr 09, 2025",
    },
    {
      id: 6,
      user: "Sarah Adams",
      role: "Tech",
      mac: "00:6G:7H:8I:9J:0K",
      location: "Davis-Apartment (West Zone)",
      pon: "OLT-West-05 P2/1/2",
      date: "Apr 08, 2025",
    },
    {
      id: 7,
      user: "Tom Wilson",
      role: "Tech",
      mac: "00:7H:8I:9J:0K:1L",
      location: "Miller-House (West Zone)",
      pon: "OLT-West-05 P2/2/1",
      date: "Apr 08, 2025",
    },
    {
      id: 8,
      user: "John Doe",
      role: "Admin",
      mac: "00:8I:9J:0K:1L:2M",
      location: "Anderson-Office (North Zone)",
      pon: "OLT-North-03 P3/1/1",
      date: "Apr 08, 2025",
    },
    {
      id: 9,
      user: "Maria Rodriguez",
      role: "Tech",
      mac: "00:9J:0K:1L:2M:3N",
      location: "Clark-Building (North Zone)",
      pon: "OLT-North-03 P3/1/2",
      date: "Apr 08, 2025",
    },
    {
      id: 10,
      user: "Alex Johnson",
      role: "Tech",
      mac: "00:0K:1L:2M:3N:4O",
      location: "Lewis-Shop (North Zone)",
      pon: "OLT-North-03 P3/2/1",
      date: "Apr 08, 2025",
    },
  ];

  const navItems: NavItem[] = [
    { name: "Dashboard", icon: "/vector-116.svg" },
    { name: "Customers", icon: "/vector-21.svg" },
    { name: "Admin", icon: "/vector-135.svg" },
    { name: "OLT Management", icon: "/vector-135.svg" },
    { name: "ONT Management", icon: "/vector-135.svg" },
    { name: "Network Maps", icon: "/vector-145.svg" },
    { name: "Reports", icon: "/vector-144.svg", active: true },
    { name: "Settings", icon: "/vector-21.svg" },
  ];

  // Added state for filtered logs with proper typing
  const [filteredLogs, setFilteredLogs] = useState<Log[]>(logs);

  // Fixed useEffect with proper dependency array
  useEffect(() => {
    // This could be used to load data from an API in a real application
    const fetchData = async (): Promise<void> => {
      try {
        // Simulating data fetch
        setFilteredLogs(logs);
      } catch (error) {
        console.error('Error fetching logs:', error);
      }
    };
    
    fetchData();
  }, []);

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
                placeholder="Search reports..."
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
                  Network Reports
                </h1>
                <p className="text-sm text-slate-500">
                  Generate and view network activity reports
                </p>
              </div>
              <div className="flex space-x-4">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  New Report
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
                  Activity Logs
                </Button>
                <Button variant="ghost">Performance</Button>
                <Button variant="ghost">Utilization</Button>
                <Button variant="ghost">Billing</Button>
                <Button variant="ghost">Inventory</Button>
              </div>
            </div>

            {/* Date Range */}
            <Card className="mb-4">
              <div className="p-4 flex items-center space-x-4">
                <span className="font-bold text-xs text-slate-900">
                  Date Range:
                </span>

                <Input
                  type="date"
                  defaultValue="2025-04-01"
                  className="w-[150px] text-xs"
                />

                <Input
                  type="date"
                  defaultValue="2025-04-09"
                  className="w-[150px] text-xs"
                />

                <Button size="sm" className="text-xs">
                  Apply
                </Button>
                <Button size="sm" variant="outline" className="text-xs">
                  Reset
                </Button>

                <div className="flex items-center space-x-2 ml-4">
                  <span className="font-bold text-xs text-slate-900">
                    Preset:
                  </span>
                  <Select defaultValue="last-week">
                    <SelectTrigger className="w-[120px] text-xs">
                      <SelectValue placeholder="Select preset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last-week">Last Week</SelectItem>
                      <SelectItem value="last-month">Last Month</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs ml-auto"
                >
                  Advanced Filters
                </Button>
              </div>
            </Card>

            {/* Activity Logs Table */}
            <div className="bg-white rounded-lg border border-0">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="text-xs font-bold text-slate-500">
                      USER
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
                      DATE
                    </TableHead>
                    <TableHead className="text-xs font-bold text-slate-500">
                      ACTION
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log, index) => (
                    <TableRow
                      key={log.id}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <TableCell className="text-xs text-slate-900">
                        {log.user} ({log.role})
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {log.mac}
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {log.location}
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {log.pon}
                      </TableCell>
                      <TableCell className="text-xs text-slate-900">
                        {log.date}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-6 text-[11px] text-blue-500 hover:text-blue-600"
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 bg-white rounded-lg border border-0 p-4">
              <span className="text-xs text-slate-500">
                Showing 1-10 of 347 log entries
              </span>

              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  disabled
                >
                  &lt;
                </Button>
                <Button variant="default" size="icon" className="h-8 w-8">
                  1
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  2
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  3
                </Button>
                <span className="text-slate-400">...</span>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  35
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  &gt;
                </Button>
              </div>
            </div>

            {/* Status Bar */}
            <div className="mt-4 bg-slate-100 p-2 text-[10px] text-slate-500 flex justify-between items-center">
              <span>Last updated: Apr 09, 2025, 11:45:22</span>
              <span>Auto-refresh: On (30s)</span>
              <span>DOTMAC Network Management System v4.2.1</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};