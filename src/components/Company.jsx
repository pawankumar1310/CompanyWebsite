const Company = () => {
    return (
        <div className="absolute flex pt-0.5 z-50 w-200 rounded-lg">
            <div className="bg-[#175CFF] p-4 w-[50%] text-white">
                <div className="font-bold text-3xl">
                    Our Company
                    <div className="border border-l-gray-50 w-50 mt-2">
                    </div>
                </div>
                <div className="py-4">
                    All companies in India are required to file various documents like financials,
                    loan agreements, list of shareholders, details of directors, details of funding rounds
                    and a lot more. These documents are credible and offer incredible insights
                    about a company. However, understanding a company by viewing its documents
                    is an extremely difficult and time consuming process.
                </div>
            </div>
            <div className="bg-white p-4 w-[50%]">
                <div className="font-bold text-2xl">
                    About Us
                    <div className="border border-black w-25 mt-2" />
                </div>
                <div className="py-4 grid grid-cols-2">
                    <div>
                        <p>About Company</p>
                        <p>Partners</p>
                        <p>Technologies</p>
                        <p>Bugs</p>
                    </div>
                    <div>
                        <p>About Company</p>
                        <p>Partners</p>
                        <p>Technologies</p>
                        <p>Bugs</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Company;
