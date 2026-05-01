export const L = {
    wrapper: { padding: "10px 20px", maxWidth: "1600px", margin: "0 auto" },
    card: { background: "#f3f3f3", borderRadius: "0", boxShadow: "none", borderBottom: "1px solid #e0e0e0", padding: "10px 12px", marginBottom: "10px" },
    title: { fontSize: "14px", fontWeight: 500, color: "#444", letterSpacing: "normal", textTransform: "none", marginBottom: "10px" },
    row: { display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "10px" },
    fieldGroup: { display: "flex", flexDirection: "column", gap: "3px" },
    label: { fontSize: "12px", fontWeight: 400, color: "#666", letterSpacing: "normal", textTransform: "none" },
    dateWrapper: { position: "relative", display: "inline-flex", alignItems: "center" },
    dateInput: { height: "30px", width: "130px", border: "1px solid #ccc", borderRadius: "4px", padding: "0 28px 0 8px", fontSize: "12px", color: "#444", background: "#fff", outline: "none", boxSizing: "border-box" },
    calendarIcon: { position: "absolute", right: "7px", top: "50%", transform: "translateY(-50%)", color: "#bbb", fontSize: "10px", pointerEvents: "none" },
    searchWrapper: { position: "relative", display: "inline-flex", alignItems: "center" },
    searchIcon: { position: "absolute", left: "7px", top: "50%", transform: "translateY(-50%)", color: "#bbb", fontSize: "10px", pointerEvents: "none" },
    searchInput: { height: "30px", width: "200px", border: "1px solid #ccc", borderRadius: "4px", padding: "0 8px 0 24px", fontSize: "12px", color: "#444", background: "#fff", outline: "none", boxSizing: "border-box" },
    selectWrapper: { position: "relative", display: "inline-flex", alignItems: "center" },
    select: { height: "30px", width: "150px", border: "1px solid #ccc", borderRadius: "4px", padding: "0 24px 0 8px", fontSize: "12px", color: "#444", background: "#fff", outline: "none", boxSizing: "border-box", appearance: "none", cursor: "pointer" },
    selectIcon: { position: "absolute", right: "7px", top: "50%", transform: "translateY(-50%)", color: "#bbb", fontSize: "10px", pointerEvents: "none" },
    applyBtn: { height: "30px", padding: "0 16px", background: "#1EB04C", color: "#fff", border: "none", borderRadius: "15px", fontSize: "12px", fontWeight: 500, cursor: "pointer", letterSpacing: "0.2px", alignSelf: "flex-end", whiteSpace: "nowrap", transition: "background 0.15s" },
};

import React from "react";

export const LField = ({ label, children }) => (
    React.createElement("div", { style: L.fieldGroup },
        React.createElement("label", { style: L.label }, label),
        children
    )
);

export const LDateInput = ({ value, onChange, placeholder = "DD/MM/YYYY", width }) => (
    React.createElement("div", { style: L.dateWrapper },
        React.createElement("input", { type: "text", placeholder, value, onChange, style: width ? { ...L.dateInput, width } : L.dateInput }),
        React.createElement("i", { className: "fas fa-calendar-alt", style: L.calendarIcon })
    )
);

export const LSearchInput = ({ value, onChange, placeholder = "Search client code", width }) => (
    React.createElement("div", { style: L.searchWrapper },
        React.createElement("i", { className: "fas fa-search", style: L.searchIcon }),
        React.createElement("input", { type: "text", placeholder, value, onChange, style: width ? { ...L.searchInput, width } : L.searchInput })
    )
);

export const LSelectInput = ({ options = [], value, onChange, width }) => (
    React.createElement("div", { style: L.selectWrapper },
        React.createElement("select", { value, onChange, style: width ? { ...L.select, width } : L.select },
            options.map((opt, i) =>
                React.createElement("option", { key: i, value: typeof opt === "object" ? opt.value : opt },
                    typeof opt === "object" ? opt.label : opt
                )
            )
        ),
        React.createElement("i", { className: "fas fa-chevron-down", style: L.selectIcon })
    )
);

export const LApplyBtn = ({ onClick, label = "SEARCH >" }) => (
    React.createElement("button", {
        onClick,
        style: L.applyBtn,
        onMouseOver: e => e.currentTarget.style.background = "#18a045",
        onMouseOut: e => e.currentTarget.style.background = "#1EB04C"
    }, label)
);
