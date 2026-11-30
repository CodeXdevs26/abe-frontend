"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pagination } from "react-pagination-bar";
import "react-pagination-bar/dist/index.css";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  checkPaymentStatus,
  checkStatus,
  paymentStatusColor,
  statusColor,
} from "@/utils/check-status";
import Link from "next/link";
import { useGetMyOrdersQuery } from "@/redux/apis/orderApi";
import { TOrder } from "../../profile/_components/ProfileContainer";
import { format } from "date-fns";
import { OrderHistorySkeleton } from "@/components/skeleton/ProfilePageSkeleton";

const pagePostsLimit = 8;

const TABLE_HEADERS = [
  "Order ID",
  "Date",
  "Total",
  "Status",
  "Payment Status",
  "Action",
];

const OrderHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { data: myOrderData, isLoading: isOrderLoading } =
    useGetMyOrdersQuery({ page: currentPage, limit: pagePostsLimit });
  const orders: TOrder[] | undefined = myOrderData?.data?.data;
  const totalOrders = Number(myOrderData?.data?.meta?.total) || 0;

  return (
    <div>
      <div className="dashboard-card py-6">
        <div className="mb-5 flex items-center justify-between px-4">
          <h3 className="text-2xl font-medium">Order History</h3>
        </div>
        {isOrderLoading ? (
          <OrderHistorySkeleton />
        ) : !orders?.length ? (
          <p className="px-4 py-10 text-center text-gray-500">
            You have not placed any orders yet.
          </p>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  {TABLE_HEADERS.map((header) => (
                    <TableHead key={header} className="text-center">
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="p-6 text-center font-medium">
                {orders.map((data) => (
                  <TableRow key={data._id}>
                    <TableCell>{data.order_id}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {format(data.createdAt, "d MMM, yyyy")}
                    </TableCell>
                    <TableCell>${Number(data.total || 0).toFixed(2)}</TableCell>
                    <TableCell className={cn(statusColor(data.status))}>
                      {checkStatus(data.status)}
                    </TableCell>
                    <TableCell
                      className={cn(paymentStatusColor(data.payment_status))}
                    >
                      {checkPaymentStatus(data.payment_status)}
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <Link
                        href={`/user/order-history/${data._id}`}
                        className="dashboard-primary-link"
                        style={{ fontSize: "1rem" }}
                      >
                        View Details
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-10 px-4 text-end">
              <Pagination
                currentPage={currentPage}
                itemsPerPage={pagePostsLimit}
                onPageChange={(pageNumber) => setCurrentPage(pageNumber)}
                totalItems={totalOrders}
                pageNeighbours={2}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
