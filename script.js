const trailerURL =
"https://www.youtube.com/watch?v=aqz-KE-bpKQ";

const loadButton =
document.getElementById("loadTrailerBtn");

const videoArea =
document.getElementById("video-area");


// Validate YouTube URL
function validateYouTubeURL(url)
{
    const pattern =
    /^https?:\/\/(www\.)?youtube\.com\/watch\?v=[\w-]+$/;

    return pattern.test(url);
}


// Extract Video ID
function getVideoID(url)
{
    const urlObj = new URL(url);
    return urlObj.searchParams.get("v");
}


// Load Trailer Securely
function loadTrailer(url)
{
    const videoID = getVideoID(url);

    if(!videoID)
    {
        showFallback();
        return;
    }

    const iframe =
    document.createElement("iframe");

    iframe.src =
    `https://www.youtube.com/embed/${videoID}`;

    iframe.loading = "lazy";

    iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

    iframe.allowFullscreen = true;

    iframe.referrerPolicy =
    "strict-origin-when-cross-origin";

    iframe.onerror = () =>
    {
        showFallback();
    };

    videoArea.innerHTML = "";
    videoArea.appendChild(iframe);
}


// Fallback Message
function showFallback()
{
    videoArea.innerHTML = "";

    const message =
    document.createElement("p");

    message.textContent =
    "Trailer is unavailable or has been removed.";

    message.classList.add("error");

    videoArea.appendChild(message);
}


// Button Click Event
loadButton.addEventListener("click", () =>
{
    if(validateYouTubeURL(trailerURL))
    {
        loadTrailer(trailerURL);
    }
    else
    {
        showFallback();
    }
});