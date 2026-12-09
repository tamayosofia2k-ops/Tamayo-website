const articles = [
    {
        title: "Crowned with Purpose: Mabalos, Pelongco Emerge Victorious at Mr. and Ms. CISC 2026",
        url: "mr-ms.html",
        image: "images/pageant.jpg",
        keywords: "news mabalos pelongco mr ms cisc 2026 pageant coronation alayon women empowerment mental health kyle gian maui"
    },
    {
        title: "Java, Python, Perl Secure Titles in CISC Days 2026 Technical Competition",
        url: "cisc-days.html",
        image: "images/games.jpg",
        keywords: "news java python perl botbuild zmrobo prompt pulse capture the flag ctf technical competition house"
    },
    {
        title: "Beyond the Flag: Three Speakers Bring Cybersecurity Lessons to CISC Days 2026",
        url: "cyber-sem.html",
        image: "images/cyber.jpg",
        keywords: "news cybersecurity seminar digital forensics sevilla juanico alix capture the flag ethical hacking blue team purple team steganography"
    },
    {
        title: "CMU Team Places in Top 30 at First Enactus Philippines Competition",
        url: "enactus-ph.html",
        image: "images/enactus.png",
        keywords: "news enactus philippines carlos castro entrepreneurship manila top 30 top 60 cmu"
    },
    {
        title: "Three Houses, 19 Competitions: CISC Days 2026 Recognizes Winners and Semester Standings",
        url: "three.html",
        image: "images/bignews.png",
        keywords: "news 19 competitions awarding semester standings points java python perl esports dota mlbb valorant tug of war quiz bowl"
    },
    {
        title: "TulAI Tungo sa Kabilang Buhay",
        url: "tulai-kabilang-buhay.html",
        image: "images/op-art1.png",
        keywords: "opinion ai artificial intelligence anthropic coxon superintelligence data center tubig kalikasan kabilang buhay"
    },
    {
        title: "Anne Curtis Lit My Fire: Lawmaker's Lust Confession Burns Down Dignity Laws",
        url: "anne-curtis-dignity-laws.html",
        image: "images/op-art2.png",
        keywords: "opinion anne curtis suntay sexual harassment safe spaces act magna carta of women cedaw dignity congress"
    },
    {
        title: "Black Gold and Policy: Why Energy Security is National Security",
        url: "black-gold-energy-security.html",
        image: "images/op-art3.png",
        keywords: "opinion oil petroleum energy security train law excise tax doe west philippine sea fuel prices"
    },
    {
        title: "A Degree, To Die For",
        url: "a-degree-to-die-for.html",
        image: "images/op-art4.png",
        keywords: "opinion cmu student safety campus security threats ailon berry memorandum asynchronous classes mental health"
    }
];

function findArticles(query) {
    const words = query.toLowerCase().split(/\s+/).filter(word => word !== "");

    return articles.filter(article => {
        const text = (article.title + " " + article.keywords).toLowerCase();
        return words.every(word => text.includes(word));
    });
}

function showResults() {
    const query = (new URLSearchParams(window.location.search).get("q") || "").trim();
    const searchInput = document.querySelector(".search-form input[name='q']");
    const summary = document.getElementById("search-summary");
    const results = document.getElementById("search-results");

    searchInput.value = query;

    if (query === "") {
        summary.textContent = "Type a keyword to search stories from The Cipher Lens.";
        return;
    }

    const matches = findArticles(query);

    if (matches.length === 0) {
        summary.textContent = "No results for \"" + query + "\".";
        results.innerHTML = "<p class=\"search-empty\">Try a different keyword, such as \"CISC\", \"cybersecurity\", or \"oil\".</p>";
        return;
    }

    summary.textContent = matches.length + (matches.length === 1 ? " result for \"" : " results for \"") + query + "\"";

    results.innerHTML = matches.map(article =>
        "<a href=\"" + article.url + "\" class=\"art\">" +
            "<img src=\"" + article.image + "\" alt=\"" + article.title + "\">" +
            "<h3>" + article.title + "</h3>" +
        "</a>"
    ).join("");
}

showResults();
