
function StatCard({ title, value, description, icon: Icon }) {
    return (
        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-zinc-500">
                        {title}
                    </p>

                    <h3 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900">
                        {value ?? 0}
                    </h3>

                    <p className="mt-2 text-xs text-zinc-500">
                        {description}
                    </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Icon size={20} />
                </div>
            </div>
        </div>
    );
}

export default StatCard;
