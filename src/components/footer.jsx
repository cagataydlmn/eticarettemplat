export default function Footer() {
    return (
        <footer className="border-t border-zinc-200 bg-white mt-10">
            <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                    <div className="font-semibold text-zinc-900">Eticaret</div>
                    <p className="mt-2 text-sm text-zinc-600">
                        E-ticaret template footer alanı.
                    </p>
                </div>

                <div>
                    <div className="text-sm font-semibold text-zinc-900 mb-2">Kurumsal</div>
                    <ul className="space-y-1 text-sm text-zinc-600">
                        <li>Hakkımızda</li>
                        <li>İletişim</li>
                        <li>Kariyer</li>
                    </ul>
                </div>

                <div>
                    <div className="text-sm font-semibold text-zinc-900 mb-2">Yardım</div>
                    <ul className="space-y-1 text-sm text-zinc-600">
                        <li>Sıkça Sorulan Sorular</li>
                        <li>İade & Değişim</li>
                        <li>Kargo</li>
                    </ul>
                </div>

                <div>
                    <div className="text-sm font-semibold text-zinc-900 mb-2">Yasal</div>
                    <ul className="space-y-1 text-sm text-zinc-600">
                        <li>KVKK</li>
                        <li>Mesafeli Satış Sözleşmesi</li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-zinc-100 py-4 text-center text-xs text-zinc-500">
                © {new Date().getFullYear()} AC. Tüm hakları saklıdır.
            </div>
        </footer>
    )
}