
function StatCard({ title, value, description, icon: Icon }) {
    return (
        <div className="rounded-2xl border border-[#34353D] bg-[#18191D] p-5 transition duration-200 hover:border-[#D6A84B]/40">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-[#A1A2AA]">
                        {title}
                    </p>

                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#F4F0E7]">
                        {value ?? 0}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-[#85868F]">
                        {description}
                    </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6A84B]/20 bg-[#D6A84B]/10 text-[#D6A84B]">
                    <Icon size={20} />
                </div>
            </div>
        </div>
    );
}

export default StatCard;
