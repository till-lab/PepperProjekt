
/*
 * Pepper Fußgängerassistenz
 * Tablet-Steuerung und Pepper-Kommunikation
 */

console.log("PEPPER JAVASCRIPT WIRD AUSGEFÜHRT!");

// =====================================
// 1. ANSICHTEN STEUERN
// =====================================

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
        console.log("Ansicht gewechselt:", screenId);
    } else {
        console.error("Ansicht nicht gefunden:", screenId);
    }
}


// =====================================
// 2. EREIGNISSE AN PEPPER SENDEN
// =====================================

function sendPepperEvent(eventName) {

    console.log("Pepper-Ereignis:", eventName);

    // Prüfen, ob die Pepper-JavaScript-Schnittstelle existiert
    if (
        window.ALTabletBinding &&
        typeof window.ALTabletBinding.raiseEvent === "function"
    ) {
        window.ALTabletBinding.raiseEvent(eventName);
    } else {
        console.log(
            "Pepper-Verbindung nicht vorhanden. Testmodus aktiv."
        );
    }
}


// =====================================
// 3. BENUTZERANTWORTEN
// =====================================

function answerYes() {

    document.getElementById("jsTest").innerHTML =
        "JA wurde angeklickt!";

    console.log("JA wurde angeklickt!");

    if (window.ALTabletBinding &&
        typeof window.ALTabletBinding.raiseEvent === "function") {

        document.getElementById("jsTest").innerHTML =
            "JA angeklickt - Ereignis wird gesendet!";

        window.ALTabletBinding.raiseEvent("crossing_yes");

    } else {

        document.getElementById("jsTest").innerHTML =
            "FEHLER: ALTabletBinding fehlt!";
    }

    showScreen("check");
}

function answerNo() {
    sendPepperEvent("crossing_no");
    showScreen("goodbye");
}

function cancelCrossing() {
    sendPepperEvent("crossing_cancelled");
    showScreen("start");
}

function finishCrossing() {
    sendPepperEvent("crossing_finished");
    showScreen("finish");
}

function startCrossingSimulation() {
    sendPepperEvent("crossing_simulation_started");
    showScreen("crossing");
}


// =====================================
// 4. FUNKTIONEN FÜR CHOREGRAPHE
// =====================================

// Diese Funktionen kann Pepper später
// über ALTabletService.executeJS aufrufen.

window.PepperTablet = {

    showScreen: function(screenId) {
        showScreen(screenId);
    },

    showWelcome: function() {
        showScreen("start");
    },

    showTrafficCheck: function() {
        showScreen("check");
    },

    showCrossing: function() {
        showScreen("crossing");
    },

    showFinish: function() {
        showScreen("finish");
    },

    showGoodbye: function() {
        showScreen("goodbye");
    }

};


// =====================================
// 5. INITIALISIERUNG
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    showScreen("start");

    console.log("Pepper Tablet-App gestartet.");

});
