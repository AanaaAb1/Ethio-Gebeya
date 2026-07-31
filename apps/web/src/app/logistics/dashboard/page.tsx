'use client';

import React, { useState } from 'react';
import { Truck, MapPin, Package, CheckCircle2, Clock, ShieldAlert, ArrowRight, User, Phone } from 'lucide-react';
import Link from 'next/link';

const INITIAL_SHIPMENTS = [
  {
    id: 'ord-883921',
    orderNumber: 'EG-ORD-883921',
    buyerName: 'Abebe Bikila',
    phoneNumber: '+251 911 234 567',
    region: 'Addis Ababa',
    subCity: 'Bole',
    woreda: 'Woreda 03',
    landmark: 'Behind Friendship City Center, House No. 402',
    deliveryType: 'EXPRESS_SAMEDAY',
    itemsCount: 3,
    totalAmount: 9000,
    status: 'SHIPPED',
    courierName: 'Kaleb Tadesse (Rider #14)',
  },
  {
    id: 'ord-992104',
    orderNumber: 'EG-ORD-992104',
    buyerName: 'Tigist Alemu',
    phoneNumber: '+251 922 456 789',
    region: 'Addis Ababa',
    subCity: 'Kirkos',
    woreda: 'Woreda 05',
    landmark: 'Near Mexico Square, Commercial Bank Tower',
    deliveryType: 'STANDARD_HOME_DELIVERY',
    itemsCount: 1,
    totalAmount: 4900,
    status: 'PROCESSING',
    courierName: 'Unassigned',
  },
  {
    id: 'ord-551122',
    orderNumber: 'EG-ORD-551122',
    buyerName: 'Mulugeta Tesfaye',
    phoneNumber: '+251 933 112 233',
    region: 'Addis Ababa',
    subCity: 'Yeka',
    woreda: 'Woreda 08',
    landmark: 'Megenagna Roundabout, Mada Plaza',
    deliveryType: 'STANDARD_HOME_DELIVERY',
    itemsCount: 2,
    totalAmount: 3450,
    status: 'DELIVERED',
    courierName: 'Dawit Solomon (Rider #07)',
  },
];

export default function LogisticsDashboardPage() {
  const [shipments, setShipments] = useState(INITIAL_SHIPMENTS);

  const handleUpdateStatus = (id: string, newStatus: string) => {
    setShipments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  return (
    <div className="min-h-screen bg-ethio-dark text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center font-black text-2xl text-white shadow-lg">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-white">Logistics & Courier Fleet Dispatch</h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                  Addis Ababa Hub #1
                </span>
              </div>
              <p className="text-xs text-slate-400">Manage last-mile Ethiopian door-to-door deliveries and status transitions</p>
            </div>
          </div>
          <Link
            href="/"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center gap-2 transition"
          >
            Marketplace Home
          </Link>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
            <span className="text-xs text-slate-400 font-medium">Pending Pickup</span>
            <div className="text-2xl font-extrabold text-amber-400">
              {shipments.filter((s) => s.status === 'PROCESSING').length}
            </div>
            <p className="text-[11px] text-slate-400">Ready at seller warehouse</p>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
            <span className="text-xs text-slate-400 font-medium">In Transit</span>
            <div className="text-2xl font-extrabold text-blue-400">
              {shipments.filter((s) => s.status === 'SHIPPED').length}
            </div>
            <p className="text-[11px] text-slate-400">Out with courier riders</p>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
            <span className="text-xs text-slate-400 font-medium">Delivered Today</span>
            <div className="text-2xl font-extrabold text-emerald-400">
              {shipments.filter((s) => s.status === 'DELIVERED').length}
            </div>
            <p className="text-[11px] text-slate-400">Successful customer handoffs</p>
          </div>
          <div className="glass-card p-5 rounded-2xl border border-white/5 space-y-1">
            <span className="text-xs text-slate-400 font-medium">Fleet Success Rate</span>
            <div className="text-2xl font-extrabold text-ethio-accent">98.4%</div>
            <p className="text-[11px] text-slate-400">On-time delivery performance</p>
          </div>
        </div>

        {/* Active Shipments Queue */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-6 h-6 text-ethio-accent" /> Active Delivery Dispatch Queue
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {shipments.map((shipment) => (
              <div
                key={shipment.id}
                className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
              >
                <div className="space-y-2 max-w-xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-bold text-white text-base">{shipment.orderNumber}</span>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-mono border border-white/10">
                      {shipment.deliveryType}
                    </span>
                    {shipment.status === 'PROCESSING' && (
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                        PROCESSING
                      </span>
                    )}
                    {shipment.status === 'SHIPPED' && (
                      <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/30">
                        IN TRANSIT
                      </span>
                    )}
                    {shipment.status === 'DELIVERED' && (
                      <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                        DELIVERED
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" /> {shipment.buyerName}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-ethio-gold">
                      <Phone className="w-3.5 h-3.5 text-slate-400" /> {shipment.phoneNumber}
                    </span>
                  </div>

                  <div className="bg-slate-900/60 p-3 rounded-xl border border-white/5 space-y-1 text-xs text-slate-300">
                    <div className="flex items-center gap-1 text-ethio-accent font-semibold">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{shipment.region}, {shipment.subCity} ({shipment.woreda})</span>
                    </div>
                    <p className="text-slate-400 pl-5">{shipment.landmark}</p>
                  </div>
                </div>

                {/* Dispatch Courier & Actions */}
                <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-white/10">
                  <div className="text-xs text-slate-400">
                    Assigned Courier: <span className="font-semibold text-white">{shipment.courierName}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 w-full md:w-auto">
                    {shipment.status === 'PROCESSING' && (
                      <button
                        onClick={() => handleUpdateStatus(shipment.id, 'SHIPPED')}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5"
                      >
                        <Truck className="w-4 h-4" /> Dispatch Rider
                      </button>
                    )}
                    {shipment.status === 'SHIPPED' && (
                      <button
                        onClick={() => handleUpdateStatus(shipment.id, 'DELIVERED')}
                        className="px-4 py-2 bg-ethio-accent hover:bg-emerald-600 text-ethio-dark font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Mark Delivered
                      </button>
                    )}
                    {shipment.status === 'DELIVERED' && (
                      <span className="px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-xl border border-emerald-500/20 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
