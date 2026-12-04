// דף ריק בכוונה. העיצוב הוא שלכם: Claude יבנה אותו לפי BRIEF.md והכיוון שתבחרו.

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-20">
      <div className="max-w-md">
        <h1 className="text-3xl font-bold">כאן יתחיל האתר שלכם</h1>
        <ol className="mt-6 list-decimal space-y-2 ps-5 text-lg">
          <li>ממלאים את BRIEF.md</li>
          <li>שמים רפרנסים ושרבוטים בתיקיית design</li>
          <li>כותבים ל-Claude: &quot;תציע 3 כיווני עיצוב&quot;</li>
        </ol>
      </div>
    </main>
  );
}
