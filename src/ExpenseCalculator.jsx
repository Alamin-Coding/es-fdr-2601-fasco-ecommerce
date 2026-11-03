import React, { useState } from "react";
import {
	Wallet,
	TrendingUp,
	TrendingDown,
	Plus,
	CalendarDays,
	ShoppingBasket,
	Car,
	BriefcaseBusiness,
	Ellipsis,
	ChevronDown,
	Trash2,
	Pencil,
  
} from "lucide-react";
import { formatNumber } from "./utils/formatNumber";
import { formatDate } from "./utils/formatDate";
import { TbFoodsteps } from "react-icons/tb";

const ExpenseCalculator = () => {
	// const [transactions, setTransactions] = useState([
	// 	{
	// 		id: 1,
	// 		title: "Grocery Shopping",
	// 		category: "Food & Grocery",
	// 		date: "2026-11-25",
	// 		amount: 1500,
	// 		type: "expense",
	// 		icon: ShoppingBasket,
	// 		note: "",
	// 	},
	// 	{
	// 		id: 2,
	// 		title: "Transport",
	// 		category: "Travel",
	// 		date: "Oct 30, 2026",
	// 		amount: 300,
	// 		type: "expense",
	// 		icon: Car,
	// 		note: "",
	// 	},
	// 	{
	// 		id: 3,
	// 		title: "Monthly Salary",
	// 		category: "Salary",
	// 		date: "Oct 28, 2026",
	// 		amount: 25000,
	// 		type: "income",
	// 		icon: BriefcaseBusiness,
	// 		note: "",
	// 	},
	// 	{
	// 		id: 4,
	// 		title: "Monthly Salary",
	// 		category: "Salary",
	// 		date: "Oct 28, 2025",
	// 		amount: 20000,
	// 		type: "income",
	// 		icon: BriefcaseBusiness,
	// 		note: "",
	// 	},
	// ]);

	const [transactions, setTransactions] = useState([]);

	const totalIncome =
		transactions
			.filter((item) => item.type == "income")
			.reduce((prev, curr) => prev + curr.amount, 0) ?? 0;
	const totalExpense =
		transactions
			.filter((item) => item.type == "expense")
			.reduce((prev, curr) => prev + curr.amount, 0) ?? 0;
	const availableBalance = totalIncome - totalExpense;

	const [transactionValue, setTransactionValue] = useState({
		id: transactions.length + 1,
		title: "",
		category: "",
		date: "",
		amount: 0,
		type: "",
		note: "",
    // icon: BriefcaseBusiness,
	});

  console.log(transactions)

	const handleAddTransaction = (e) => {
		e.preventDefault();

		setTransactions((prev) => {
			return [...prev, transactionValue];
		});
	};


	return (
		<div className="min-h-screen bg-slate-100 px-4 py-8 md:px-8">
			<div className="mx-auto max-w-6xl">
				{/* Header */}
				<div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
					<div>
						<h1 className="text-3xl font-bold text-slate-900">
							Expense Tracker
						</h1>
						<p className="mt-2 text-sm text-slate-500">
							Manage your income and expenses in one place.
						</p>
					</div>

					<button
						type="button"
						className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
					>
						<Plus size={20} />
						Add Transaction
					</button>
				</div>

				{/* Summary Cards */}
				<div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
					<SummaryCard
						title="Total Income"
						amount={`৳ ${formatNumber(totalIncome)}`}
						icon={TrendingUp}
						color="green"
					/>

					<SummaryCard
						title="Total Expense"
						amount={`৳ ${formatNumber(totalExpense)}`}
						icon={TrendingDown}
						color="red"
					/>

					<SummaryCard
						title="Available Balance"
						amount={`৳ ${formatNumber(availableBalance)}`}
						icon={Wallet}
						color="blue"
					/>
				</div>

				{/* Main Content */}
				<div className="grid items-start gap-6 lg:grid-cols-5">
					{/* Transaction Form */}
					<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-2">
						<div className="mb-6">
							<h2 className="text-xl font-bold text-slate-900">
								Add New Transaction
							</h2>
							<p className="mt-1 text-sm text-slate-500">
								Enter your transaction details below.
							</p>
						</div>

						<form
							className="space-y-5"
							onSubmit={(e) => handleAddTransaction(e)}
						>
							{/* Title */}
							<div>
								<label
									htmlFor="title"
									className="mb-2 block text-sm font-semibold text-slate-700"
								>
									Transaction Title
								</label>
								<input
									id="title"
									type="text"
									name="title"
									value={transactionValue.title}
									onChange={(e) =>
										setTransactionValue((prev) => ({
											...prev,
											title: e.target.value,
										}))
									}
									placeholder="e.g. Grocery Shopping"
									className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
								/>
							</div>

							{/* Amount */}
							<div>
								<label
									htmlFor="amount"
									className="mb-2 block text-sm font-semibold text-slate-700"
								>
									Amount (৳)
								</label>
								<input
									id="amount"
									type="number"
									name="amount"
									value={transactionValue.amount}
									onChange={(e) =>
										setTransactionValue((prev) => ({
											...prev,
											amount: Number(e.target.value),
										}))
									}
									min="0"
									placeholder="Enter amount"
									className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
								/>
							</div>

							{/* Transaction Type */}
							<div>
								<p className="mb-2 text-sm font-semibold text-slate-700">
									Transaction Type
								</p>

								<div className="grid grid-cols-2 gap-3">
									<label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3 py-3 text-sm font-medium text-green-700">
										<input
											type="radio"
											value="income"
											name="type"
											onChange={(e) =>
												setTransactionValue((prev) => ({ 
													...prev,
													type: e.target.value,
												}))
											}
											className="accent-green-600"
										/>
										<TrendingUp size={18} />
										Income
									</label>

									<label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm font-medium text-red-600">
										<input
											type="radio"
											name="type"
											value="expense"
											onChange={(e) =>
												setTransactionValue((prev) => ({
													...prev,
													type: e.target.value,
												}))
											}
											defaultChecked
											className="accent-red-600"
										/>
										<TrendingDown size={18} />
										Expense
									</label>
								</div>
							</div>

							{/* Category */}
							<div>
								<label
									htmlFor="category"
									className="mb-2 block text-sm font-semibold text-slate-700"
								>
									Category
								</label>
								<div className="relative">
									<select
										id="category"
										// defaultValue=""
										name="category"
										value={transactionValue.category}
										onChange={(e) =>
											setTransactionValue((prev) => ({
												...prev,
												category: e.target.value,
											}))
										}
										className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
									>
										<option value="" disabled>
											Select category
										</option>
										<option value="food">Food & Grocery</option>
										<option value="transport">Transport</option>
										<option value="shopping">Shopping</option>
										<option value="bills">Bills & Utilities</option>
										<option value="health">Health</option>
										<option value="salary">Salary</option>
										<option value="other">Other</option>
									</select>
									<ChevronDown
										size={18}
										className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>
								</div>
							</div>

							{/* Date */}
							<div>
								<label
									htmlFor="date"
									className="mb-2 block text-sm font-semibold text-slate-700"
								>
									Date
								</label>
								<div className="relative">
									<input
										id="date"
										type="date"
										name="date"
										value={transactionValue.date}
										onChange={(e) =>
											setTransactionValue((prev) => ({
												...prev,
												date: e.target.value,
											}))
										}
										className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
									/>
									<CalendarDays
										size={18}
										className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>
								</div>
							</div>

							{/* Note */}
							<div>
								<label
									htmlFor="note"
									className="mb-2 block text-sm font-semibold text-slate-700"
								>
									Note (Optional)
								</label>
								<textarea
									id="note"
									rows="3"
									name="note"
									value={transactionValue.note}
									onChange={(e) =>
										setTransactionValue((prev) => ({
											...prev,
											note: e.target.value,
										}))
									}
									placeholder="Write a short note..."
									className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
								/>
							</div>

							{/* Submit */}
							<button
								type="submit"
								className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700"
							>
								<Plus size={20} />
								Add Transaction
							</button>
						</form>
					</section>

					{/* Recent Transactions */}
					<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-3">
						<div className="mb-6 flex items-center justify-between gap-3">
							<div>
								<h2 className="text-xl font-bold text-slate-900">
									Recent Transactions
								</h2>
								<p className="mt-1 text-sm text-slate-500">
									Your latest financial activities.
								</p>
							</div>

							<button
								type="button"
								className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
								aria-label="More options"
							>
								<Ellipsis size={22} />
							</button>
						</div>

						{/* Search and Filter UI */}
						<div className="mb-5 flex flex-col gap-3 sm:flex-row">
							<input
								type="search"
								placeholder="Search transactions..."
								className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
							/>

							<select
								defaultValue="all"
								aria-label="Filter transactions"
								className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
							>
								<option value="all">All Transactions</option>
								<option value="income">Income</option>
								<option value="expense">Expenses</option>
							</select>
						</div>

						{/* Table Header */}
						<div className="hidden grid-cols-12 gap-2 border-b border-slate-100 px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400 sm:grid">
							<span className="col-span-6">Transaction</span>
							<span className="col-span-3">Date</span>
							<span className="col-span-3 text-right">Amount</span>
						</div>

						{/* Transaction Items */}
						<div className="divide-y divide-slate-100">
							{transactions?.map((transaction) => {
								const Icon = transaction.category == "salary" ? BriefcaseBusiness :  
                            transaction.category == "transport" ? Car :
                            transaction.category == "foods" ? TbFoodsteps :
                            transaction.category == "shopping" ? ShoppingBasket : ""

								const isIncome = transaction.type === "income";

								return (
									<div
										key={transaction.id}
										className="flex items-center gap-3 py-4"
									>
										<div
											className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
												isIncome ?
													"bg-green-50 text-green-600"
												:	"bg-red-50 text-red-500"
											}`}
										>
											<Icon size={21} />
										</div>

										<div className="min-w-0 flex-1">
											<h3 className="truncate text-sm font-semibold text-slate-800">
												{transaction.title}
											</h3>
											<p className="mt-1 text-xs text-slate-400">
												{transaction.category}
											</p>
											<p className="mt-1 text-xs text-slate-400 sm:hidden">
												{transaction.date}
											</p>
										</div>

										<div className="hidden text-xs text-slate-500 sm:block sm:w-24">
											{formatDate(transaction.date)}
										</div>

										<div className="text-right">
											<p
												className={`whitespace-nowrap text-sm font-bold ${
													isIncome ? "text-green-600" : "text-red-500"
												}`}
											>
												{isIncome ? "+" : "-"} ৳{" "}
												{transaction.amount.toLocaleString("en-BD")}
											</p>

											<div className="mt-2 flex justify-end gap-1">
												<button
													type="button"
													aria-label="Edit transaction"
													className="rounded-md p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
												>
													<Pencil size={15} />
												</button>
												<button
													type="button"
													aria-label="Delete transaction"
													className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
												>
													<Trash2 size={15} />
												</button>
											</div>
										</div>
									</div>
								);
							})}
						</div>

						{/* Footer */}
						<div className="mt-5 border-t border-slate-100 pt-4 text-center">
							<button
								type="button"
								className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
							>
								View All Transactions →
							</button>
						</div>
					</section>
				</div>

				<p className="mt-8 text-center text-xs text-slate-400">
					Expense Tracker UI · Built with React & Tailwind CSS
				</p>
			</div>
		</div>
	);
};

function SummaryCard({ title, amount, icon: Icon, color }) {
	const styles = {
		green: {
			card: "border-green-100",
			icon: "bg-green-50 text-green-600",
			text: "text-green-600",
		},
		red: {
			card: "border-red-100",
			icon: "bg-red-50 text-red-500",
			text: "text-red-500",
		},
		blue: {
			card: "border-blue-100",
			icon: "bg-blue-50 text-blue-600",
			text: "text-blue-600",
		},
	};

	const style = styles[color];

	return (
		<div
			className={`rounded-2xl border ${style.card} bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
		>
			<div className="flex items-center justify-between gap-3">
				<p className="text-sm font-medium text-slate-500">{title}</p>
				<div className={`rounded-xl p-3 ${style.icon}`}>
					<Icon size={22} />
				</div>
			</div>

			<p className={`mt-4 text-2xl font-bold ${style.text}`}>{amount}</p>

			<p className="mt-2 text-xs text-slate-400">Overview of your finances</p>
		</div>
	);
}

export default ExpenseCalculator;
