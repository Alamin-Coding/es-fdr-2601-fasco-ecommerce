import React, { useState } from "react";
import ProductCart from "./ProductCart";
import Sidebar from "./Sidebar";
import shopImage from "../assets/shopImage.png";
import { FaChevronRight } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import { Link } from "react-router";
import { useGetProductsQuery } from "../services/product";
import ProductSkeleton from "../skeletons/ProductSkeleton";

// Pagination NPM
import ResponsivePagination from "react-responsive-pagination";
import 'react-responsive-pagination/themes/classic-light-dark.css';

import {
	Barcode,
	Tally2,
	Tally3,
	Tally4,
	Tally5,
	TextAlignJustify,
} from "lucide-react";

const FashionSection = () => {
	const PER_PAGE = 12;
	const [page, setPage] = useState(1);
	const [priceRange, setPriceRange] = useState(null);
	const [selectedBrand, setSelectedBrand] = useState(null);
	const localStoreValue = localStorage.getItem("grid") || 3;
	const [grid, setGrid] = useState(Number(localStoreValue));
	const { data, isLoading } = useGetProductsQuery();

	// 1) Price + Brand filter
	const filteredProducts = (data?.products || []).filter((item) => {
		const priceMatch =
			priceRange ?
				item.price >= priceRange.min && item.price < priceRange.max
			:	true;
		const brandMatch = selectedBrand ? item.brand === selectedBrand : true;
		return priceMatch && brandMatch;
	});

	// 2 Pagination
	const totalPages = Math.ceil(filteredProducts.length / PER_PAGE);
	const currentProducts = filteredProducts.slice(
		(page - 1) * PER_PAGE,
		page * PER_PAGE,
	);

	const brands = Array.from(
		new Set(data?.products.map((item) => item.brand)),
	).filter((item) => item !== undefined);

	const handleGridShow = (value) => {
		localStorage.setItem("grid", value);
		setGrid(value);
	};

	// const [currentPage, setCurrentPage] = useState(page);
	// const totalPages = 20;

	// const handleSetPage = ()=> {
	// 	setCurrentPage()
	// 	setPage(currentPage)
	// }

	return (
		<>
			<section className=" mt-20 mb-17.5 ">
				<div className="container mx-auto text-center">
					<div className=" ">
						<h1 className="font-volkhov font-bold text-heading text-[42px]">
							Fashion
						</h1>
						<div className="flex items-center  justify-center gap-2">
							<a
								href="/Home"
								className="font-jost font-normal text-[16px] text-paragraph"
							>
								Home
							</a>
							<FaChevronRight className="text-paragraph" />
							<a
								href="/Fashion"
								className="font-jost font-normal text-[16px] text-paragraph"
							>
								Fashion
							</a>
						</div>
					</div>
					<div className="  mt-[148px] pb-16 ">
						<div className="grid grid-cols-[3fr_7fr]  gap-6  ">
							<div className=" ">
								<Sidebar
									priceRange={priceRange}
									setPriceRange={setPriceRange}
									setPage={setPage}
								/>
							</div>
							<div className=" ">
								<div>
									<div className="flex justify-between items-center mb-5 ">
										<div className="flex items-center gap-3">
											<p className="font-volkhov font-normal text-heading text-[24px]">
												Best selling
											</p>
											<FaChevronDown />
										</div>
										<div className="flex gap-2">
											<button
												onClick={() => handleGridShow(1)}
												className="bg-gray-100 p-2 cursor-pointer"
											>
												<TextAlignJustify />
											</button>
											<button
												onClick={() => handleGridShow(2)}
												className="bg-gray-100 p-2 cursor-pointer"
											>
												<Tally2 />
											</button>
											<button
												onClick={() => handleGridShow(3)}
												className="bg-gray-100 p-2 cursor-pointer"
											>
												<Tally3 />
											</button>
											<button
												onClick={() => handleGridShow(4)}
												className="bg-gray-100 p-2 cursor-pointer"
											>
												<Tally4 />
											</button>
											<button
												onClick={() => handleGridShow(5)}
												className="bg-gray-100 p-2 cursor-pointer"
											>
												<Barcode />
											</button>
										</div>
									</div>
									<div className={`grid grid-cols-${grid} gap-5`}>
										{isLoading ?
											<ProductSkeleton />
										:	currentProducts.map((item) => (
												<ProductCart
													key={item.id}
													id={item.id}
													image={item.thumbnail}
													title={item.title}
													price={`${item.price}`}
													grid={grid == 1}
												/>
											))
										}
									</div>
								</div>
							</div>
						</div>
					</div>
					= {/* PAGINATION UI */}
					<div>
						{/* <div className="flex items-center justify-center gap-3">
							<button
								onClick={() => setPage(page - 1)}
								className="bg-gray-300 px-2 py-1 flex items-center justify-center  hover:bg-black hover:text-white transition-all duration-300"
							>
								Prev
							</button>
							{Array.from({ length: totalPages }, (_, i) => i + 1).map(
								(num) => (
									<button
										key={num}
										onClick={() => setPage(num)}
										className={` rounded-full  w-8 h-8 flex items-center justify-center cursor-pointer  hover:bg-black hover:text-white transition-all duration-300 ${page === num ? "bg-[#F3F3F3]" : "bg-transparent"}`}
									>
										{num}
									</button>
								),
							)}
							<button
								onClick={() => setPage(page + 1)}
								className="bg-gray-300 px-2 py-1 flex items-center justify-center  hover:bg-black hover:text-white transition-all duration-300"
							>
								Next
							</button>
						</div> */}
						<ResponsivePagination
							current={page}
							total={totalPages}
							onPageChange={setPage}
						/>
					</div>
				</div>
			</section>
		</>
	);
};

export default FashionSection;
