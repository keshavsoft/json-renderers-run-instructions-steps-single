var e = {
	buildHeader: {
		tagName: "th",
		textContent: "${columnName}",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: { width: "${width}" }
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-column": "${columnName}",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{
				tagName: "span",
				textContent: "${columnName}"
			}, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				placeholder: "enter ${columnName}",
				name: "${columnName}",
				id: "${columnName}",
				list: "${columnName}",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		textContent: "${rowValue}",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		textContent: "${columnName}",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "${agg:count}",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		textContent: "${rowValue}",
		attributes: { value: "${rowValue}" }
	},
	buildSelect: {
		tagName: "select",
		attributes: {
			id: "${columnName}",
			name: "${columnName}",
			"data-name": "${columnName}",
			class: "form-select shadow-sm mb-3"
		},
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {
			id: "${columnName}",
			"data-name": "${columnName}"
		},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${columnName}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold text-capitalize"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "${columnName}",
				name: "${columnName}",
				placeholder: "Enter ${columnName}...",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				for: "${id}",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				placeholder: "${placeholder}",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: {
				class: "accordion-header",
				id: "heading-${id}"
			},
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#collapse-${id}",
					"aria-expanded": "false",
					"aria-controls": "collapse-${id}"
				},
				textContent: "${title}"
			}]
		}, {
			tagName: "div",
			attributes: {
				id: "collapse-${id}",
				class: "accordion-collapse collapse",
				"aria-labelledby": "heading-${id}",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" },
				textContent: "${content}"
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				src: "${imageSrc}",
				alt: "${imageAlt}",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" },
			textContent: "${title}"
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" },
			textContent: "${text}"
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" },
		textContent: "${headerTitle}"
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" },
		textContent: "${footerText}"
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		},
		textContent: "${text}"
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{
			tagName: "span",
			textContent: "${text}"
		}, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" },
			textContent: "${badge}"
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: {
				class: "nav-link text-dark fw-medium",
				href: "${href}"
			},
			textContent: "${text}"
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" },
						textContent: "${title}"
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" },
						textContent: "${description}"
					},
					{
						tagName: "a",
						attributes: {
							class: "btn btn-outline-primary btn-sm mt-3",
							href: "${href}"
						},
						textContent: "${actionText}"
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}"
			}
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				multiple: "${multiple}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alpha: "${alpha}",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				colorspace: "${colorspace}",
				list: "${list}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				switch: "${switch}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				accept: "${accept}",
				capture: "${capture}",
				multiple: "${multiple}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alt: "${alt}",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				height: "${height}",
				src: "${src}",
				width: "${width}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				popovertarget: "${popovertarget}",
				popovertargetaction: "${popovertargetaction}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	buildHeaderNavItemTemplate: {
		tagName: "li",
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white text-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class}",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	},
	buildHeaderNavItemTemplateResponsive: {
		tagName: "li",
		attributes: { class: "nav-item" },
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white d-flex flex-row-reverse justify-content-between align-items-center gap-2 flex-lg-column text-lg-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class} me-0 me-lg-auto ms-auto mb-0 mb-lg-1",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	}
}, 
// node_modules/declarative-spec/src/v11/meta.js
c = {
	name: "declarative-spec",
	version: "1.11.1"
}, 
// node_modules/declarative-spec/src/v11/register.js
t = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: c,
		data: e
	});
}, 
// node_modules/declarative-spec/src/v11/index.js
M = e;
t(e);
// node_modules/jsonpathly/dist/index.mjs
var i = Object.defineProperty, a = Object.getOwnPropertySymbols, o = Object.prototype.hasOwnProperty, s = Object.prototype.propertyIsEnumerable, n = Math.pow, l = (e, t, n) => t in e ? i(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, u = (e, t) => {
	for (var n in t ||= {}) o.call(t, n) && l(e, n, t[n]);
	if (a) for (var n of a(t)) s.call(t, n) && l(e, n, t[n]);
	return e;
}, d = class extends Error {
	constructor(e, t, n) {
		super(n), this.name = "JSONPathSyntaxError", this.line = e, this.charPositionInLine = t, this.msg = n;
	}
}, f = class extends Error {
	constructor() {
		super(...arguments), this.name = "JSONPathLimitError";
	}
}, p = () => void 0, m = (e, t, n, r) => {
	if (r(), typeof e == "string" && typeof t == "string" && e.length === t.length && r(e.length), e === t) return !0;
	if (e === null || t === null || e === void 0 || t === void 0 || typeof e != typeof t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e) && Array.isArray(t)) {
		let r = b(e);
		return r === b(t) && (n.push({
			x: e,
			y: t,
			keys: null,
			length: r,
			i: 0
		}), !0);
	}
	if (typeof e == "object" && typeof t == "object") {
		let i = y(e), a = y(t);
		return r(i.length + a.length), i.length === a.length && (n.push({
			x: e,
			y: t,
			keys: i,
			length: i.length,
			i: 0
		}), !0);
	}
	return !1;
}, h = (e, t, n = p) => {
	let r = [];
	if (!m(e, t, r, n)) return !1;
	for (; r.length > 0;) {
		let e = r[r.length - 1];
		if (e.i >= e.length) r.pop();
		else if (e.keys === null) {
			let t = e.i++;
			if (!m(_(e.x, t), _(e.y, t), r, n)) return !1;
		} else {
			let t = e.i++, i = e.keys[t], a = e.x, o = e.y;
			if (n(i.length), !g(o, i) || !g(a, i)) return !1;
			let s = a[i];
			if (!g(o, i) || !m(s, o[i], r, n)) return !1;
		}
	}
	return !0;
}, g = (e, t) => Object.prototype.hasOwnProperty.call(e, t), _ = (e, t) => g(e, t) ? e[t] : void 0, ee = 16383, v = 1e3, y = (e) => {
	let t = Object.keys(e);
	for (let e of t) if (e.length > v) throw new f(`Member name too long (maximum ${v} characters)`);
	return t;
}, b = (e) => {
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 0xffffffff) throw TypeError("Invalid array length");
	return t;
}, x = (e) => e instanceof RangeError && /call stack/i.test(e.message), S = (e) => Array.isArray(e), te = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), C = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, w = (e) => typeof e == "number", T = (e) => typeof e == "string", E = (e) => e !== void 0;
function ne(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function re(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var ie = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		return "Expected " + function(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}(e) + " but " + (t ? "\"" + a(t) + "\"" : "end of input") + " found.";
	}
};
function ae(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: nc }, a = nc, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", h = "size", g = "empty", _ = "true", ee = "false", v = "null", y = /^[,\]]/, b = /^[+\-]/, x = /^[*\/]/, S = /^[a-zA-Z_]/, te = /^[\x80-\uFFFF_]/, C = /^[a-zA-Z0-9_]/, w = /^[0-9@$\-]/, T = /^[^\/\\]/, E = /^[gimsuy]/, ae = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, oe = /^[\uD800-\uDBFF]/, se = /^[\uDC00-\uDFFF]/, D = /^[0-9]/, ce = /^[1-9]/, le = /^[eE]/, ue = /^["\\]/, de = /^['\\]/, et = /^[ -\uD7FF\uE000-\uFFFF]/, tt = /^[dD]/, nt = /^[89abAB]/, rt = /^[c-fC-F]/, it = /^[0-9a-fA-F]/, at = /^[ \t\n\r]/, ot = J([",", "]"], !1, !1, !1), st = q("length", !1), ct = q("count", !1), lt = q("match", !1), O = q("search", !1), ut = q("value", !1), dt = J(["+", "-"], !1, !1, !1), en = J(["*", "/"], !1, !1, !1), tn = ds("string"), k = J([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), nn = J([["", "￿"], "_"], !1, !1, !1), A = J([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), j = q("-", !1), rn = J([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), an = q("$", !1), on = q("@", !1), sn = q("..", !1), cn = q(".", !1), ln = q("*", !1), un = q("&&", !1), dn = q("||", !1), er = q("!", !1), tr = q("==", !1), nr = q("!=", !1), rr = q(">=", !1), ir = q(">", !1), ar = q("<=", !1), or = q("<", !1), sr = q("=~", !1), cr = q("in", !1), lr = q("nin", !1), ur = q("subsetof", !1), dr = q("anyof", !1), ei = q("noneof", !1), ti = q("sizeof", !1), ni = q("size", !1), ri = q("empty", !1), ii = q("true", !1), ai = q("false", !1), oi = q("null", !1), si = q("{", !1), ci = q("}", !1), li = q("[", !1), ui = q("]", !1), di = q(":", !1), M = q(",", !1), ea = q("(", !1), ta = q(")", !1), na = q("?", !1), ra = ds("regex"), N = q("/", !1), ia = J(["/", "\\"], !0, !1, !1), P = q("\\", !1), aa = { type: "any" }, oa = J([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), sa = J([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), ca = J([["\ud800", "\udbff"]], !1, !1, !1), la = J([["\udc00", "\udfff"]], !1, !1, !1), F = J([["0", "9"]], !1, !1, !1), ua = ds("number"), da = q("0", !1), eo = J([["1", "9"]], !1, !1, !1), I = ds("integer"), L = J(["e", "E"], !1, !1, !1), to = q("\"", !1), R = q("'", !1), no = J(["\"", "\\"], !1, !1, !1), ro = J(["'", "\\"], !1, !1, !1), io = J([[" ", "퟿"], ["", "￿"]], !1, !1, !1), ao = q("b", !1), oo = q("f", !1), so = q("n", !1), co = q("r", !1), lo = q("t", !1), uo = q("u", !1), es = J(["d", "D"], !1, !1, !1), z = J([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), ts = q("\\u", !1), ns = J([["c", "f"], ["C", "F"]], !1, !1, !1), rs = J([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), is = J([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function as(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function os(e) {
		return e.join("");
	}
	let B = t.peg$currPos | 0, V = B, H = [{
		line: 1,
		column: 1
	}], U = B, ss = t.peg$maxFailExpected || [], W = t.peg$silentFails | 0, G = /* @__PURE__ */ new Map(), K;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function cs() {
		return e.substring(V, B);
	}
	function ls(e, t) {
		throw t = t === void 0 ? tc(V, B) : t, function(e, t) {
			return new ie(e, null, null, t);
		}(e, t);
	}
	function us(t = B) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function q(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function J(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function ds(e) {
		return {
			type: "other",
			description: e
		};
	}
	function ec(t) {
		let n = H[t], r;
		if (n) return n;
		if (t >= H.length) r = H.length - 1;
		else for (r = t; !H[--r];);
		for (n = H[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return H[t] = n, n;
	}
	function tc(e, t, n) {
		let i = ec(e), a = ec(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function Y(e) {
		B < U || (B > U && (U = B, ss = []), ss.push(e));
	}
	function nc() {
		let t, r;
		return t = B, ul() === n ? (B = t, t = n) : (r = rc(), function() {
			let t, r;
			return t = B, W++, e.length > B ? (r = e.charAt(B), B++) : (r = n, W === 0 && Y(aa)), W--, r === n ? t = void 0 : (B = t, t = n), t;
		}() === n ? (B = t, t = n) : (V = t, t = function(e) {
			return {
				type: "root",
				next: ne(e)
			};
		}(r))), t;
	}
	function rc() {
		let e, t, r, i, a;
		for (e = B, t = [], r = B, i = $(), (a = ic()) === n ? (B = r, r = n) : r = i = [i, a]; r !== n;) t.push(r), r = B, i = $(), (a = ic()) === n ? (B = r, r = n) : r = i = [i, a];
		return V = e, e = t = t.map((e) => e[1]);
	}
	function ic() {
		let t;
		return (t = function() {
			let t, r;
			return t = B, function() {
				let t;
				return e.substr(B, 2) === ".." ? (t = "..", B += 2) : (t = n, W === 0 && Y(sn)), t;
			}() === n || (r = function() {
				let e, t;
				return e = B, (t = dl()) !== n && (V = e, t = { type: "wildcard" }), (e = t) === n && (e = B, (t = ll()) !== n && (V = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), (e = t) === n && (e = B, (t = ac()) !== n && (V = e, t = t), e = t)), e;
			}()) === n ? (B = t, t = n) : (V = t, t = function(e) {
				return {
					type: "dotdot",
					value: e
				};
			}(r)), t;
		}()) === n && (t = function() {
			let t, r, i;
			return t = B, (r = function() {
				let t;
				return e.charCodeAt(B) === 46 ? (t = ".", B++) : (t = n, W === 0 && Y(cn)), t;
			}()) === n || (i = function() {
				let e, t;
				return e = B, (t = dl()) !== n && (V = e, t = { type: "wildcard" }), (e = t) === n && (e = B, (t = ll()) !== n && (V = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), e = t), e;
			}()) === n ? (B = t, t = n) : (V = t, t = function(e) {
				return {
					type: "dot",
					value: e
				};
			}(i)), t === n && (t = B, (r = ac()) !== n && (V = t, r = r), t = r), t;
		}()), t;
	}
	function ac() {
		let e, t;
		return e = B, ou() === n ? (B = e, e = n) : ($(), (t = function() {
			let e, t, r, i, a, o, s, c;
			if (e = B, (t = il()) !== n) {
				for (r = [], i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = il()) === n ? (B = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = il()) === n ? (B = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				V = e, e = function(e, t) {
					return t.length > 0 ? {
						type: "bracketExpression",
						value: {
							type: "unions",
							values: [e, ...t.map((e) => e[3])]
						}
					} : {
						type: e.type === "numericLiteral" || e.type === "stringLiteral" || e.type === "identifier" ? "bracketMember" : "bracketExpression",
						value: e
					};
				}(t, r);
			} else B = e, e = n;
			return e;
		}()) === n ? (B = e, e = n) : ($(), su() === n ? (B = e, e = n) : (V = e, e = t))), e;
	}
	function oc() {
		let e, t, r, i, a, o, s, c, l = B * 91 + 10, u = G.get(l);
		if (u) return B = u.nextPos, u.result;
		if (e = B, (t = sc()) !== n) {
			for (r = [], i = B, a = $(), (o = tu()) === n ? (B = i, i = n) : (s = $(), (c = sc()) === n ? (B = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = B, a = $(), (o = tu()) === n ? (B = i, i = n) : (s = $(), (c = sc()) === n ? (B = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			V = e, e = function(e, t) {
				return re(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "or",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else B = e, e = n;
		return G.set(l, {
			nextPos: B,
			result: e
		}), e;
	}
	function sc() {
		let e, t, r, i, a, o, s, c;
		if (e = B, (t = cc()) !== n) {
			for (r = [], i = B, a = $(), (o = eu()) === n ? (B = i, i = n) : (s = $(), (c = cc()) === n ? (B = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = B, a = $(), (o = eu()) === n ? (B = i, i = n) : (s = $(), (c = cc()) === n ? (B = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			V = e, e = function(e, t) {
				return re(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "and",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else B = e, e = n;
		return e;
	}
	function cc() {
		let t, r, i;
		return t = B, nu() === n ? (B = t, t = n) : ($(), (r = lu()) === n ? (B = t, t = n) : ($(), (i = oc()) === n ? (B = t, t = n) : ($(), uu() === n ? (B = t, t = n) : (V = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(i))))), t === n && (t = B, nu() === n ? (B = t, t = n) : ($(), (r = lc()) === n ? (B = t, t = n) : (V = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(r))), t === n && (t = function() {
			let t, r, i, a, o;
			return t = B, (r = el()) === n ? (B = t, t = n) : (i = B, a = $(), (o = function() {
				let t, r, i;
				return t = B, (r = function() {
					let t, r;
					return t = B, (r = function() {
						let t;
						return e.substr(B, 2) === "==" ? (t = "==", B += 2) : (t = n, W === 0 && Y(tr)), t;
					}()) !== n && (V = t, r = "eq"), (t = r) === n && (t = B, (r = function() {
						let t;
						return e.substr(B, 2) === "!=" ? (t = "!=", B += 2) : (t = n, W === 0 && Y(nr)), t;
					}()) !== n && (V = t, r = "ne"), (t = r) === n && (t = B, (r = function() {
						let t;
						return e.substr(B, 2) === "<=" ? (t = "<=", B += 2) : (t = n, W === 0 && Y(ar)), t;
					}()) !== n && (V = t, r = "le"), (t = r) === n && (t = B, (r = function() {
						let t;
						return e.charCodeAt(B) === 60 ? (t = "<", B++) : (t = n, W === 0 && Y(or)), t;
					}()) !== n && (V = t, r = "lt"), (t = r) === n && (t = B, (r = function() {
						let t;
						return e.substr(B, 2) === ">=" ? (t = ">=", B += 2) : (t = n, W === 0 && Y(rr)), t;
					}()) !== n && (V = t, r = "ge"), (t = r) === n && (t = B, (r = function() {
						let t;
						return e.charCodeAt(B) === 62 ? (t = ">", B++) : (t = n, W === 0 && Y(ir)), t;
					}()) !== n && (V = t, r = "gt"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 2) === "in" ? (r = "in", B += 2) : (r = n, W === 0 && Y(cr)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "in"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 3) === "nin" ? (r = "nin", B += 3) : (r = n, W === 0 && Y(lr)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "nin"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 8) === d ? (r = d, B += 8) : (r = n, W === 0 && Y(ur)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "subsetof"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 5) === f ? (r = f, B += 5) : (r = n, W === 0 && Y(dr)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "anyof"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 6) === p ? (r = p, B += 6) : (r = n, W === 0 && Y(ei)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "noneof"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 6) === m ? (r = m, B += 6) : (r = n, W === 0 && Y(ti)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "sizeof"), (t = r) === n && (t = B, (r = function() {
						let t, r, i, a;
						return t = B, e.substr(B, 4) === h ? (r = h, B += 4) : (r = n, W === 0 && Y(ni)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (V = t, r = "size"), t = r)))))))))))), t;
				}()) === n ? (B = t, t = n) : ($(), (i = el()) === n ? (B = t, t = n) : (V = t, t = function(e, t) {
					return {
						operator: e,
						right: t
					};
				}(r, i))), t === n && (t = B, (r = function() {
					let t;
					return e.substr(B, 2) === "=~" ? (t = "=~", B += 2) : (t = n, W === 0 && Y(sr)), t;
				}()) === n ? (B = t, t = n) : ($(), (i = function() {
					let t, r, i;
					return t = B, (r = function() {
						let t, r, i, a, o, s;
						if (W++, t = B, e.charCodeAt(B) === 47 ? (r = "/", B++) : (r = n, W === 0 && Y(N)), r !== n) {
							for (i = [], a = e.charAt(B), T.test(a) ? B++ : (a = n, W === 0 && Y(ia)), a === n && (a = B, e.charCodeAt(B) === 92 ? (o = "\\", B++) : (o = n, W === 0 && Y(P)), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && Y(aa)), s === n ? (B = a, a = n) : a = o = [o, s])); a !== n;) i.push(a), a = e.charAt(B), T.test(a) ? B++ : (a = n, W === 0 && Y(ia)), a === n && (a = B, e.charCodeAt(B) === 92 ? (o = "\\", B++) : (o = n, W === 0 && Y(P)), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && Y(aa)), s === n ? (B = a, a = n) : a = o = [o, s]));
							e.charCodeAt(B) === 47 ? (a = "/", B++) : (a = n, W === 0 && Y(N)), a === n ? (B = t, t = n) : (V = t, t = as(i));
						} else B = t, t = n;
						return W--, t === n && (r = n, W === 0 && Y(ra)), t;
					}()) === n ? (B = t, t = n) : (i = function() {
						let t, r, i;
						for (t = B, r = [], i = e.charAt(B), E.test(i) ? B++ : (i = n, W === 0 && Y(oa)); i !== n;) r.push(i), i = e.charAt(B), E.test(i) ? B++ : (i = n, W === 0 && Y(oa));
						return V = t, t = r = os(r);
					}(), V = t, t = function(e, t) {
						return {
							type: "value",
							subtype: "regex",
							value: e,
							opts: t || ""
						};
					}(r, i)), t;
				}()) === n ? (B = t, t = n) : (V = t, t = function(e) {
					return {
						operator: "reg",
						right: e
					};
				}(i))), t === n && (t = B, (r = function() {
					let t, r, i, a;
					return t = B, e.substr(B, 5) === g ? (r = g, B += 5) : (r = n, W === 0 && Y(ri)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
				}()) !== n && (V = t, r = { operator: "empty" }), t = r)), t;
			}()) === n ? (B = i, i = n) : i = a = [a, o], i === n && (i = null), V = B, a = function(e, t) {
				return t !== null || e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
			}(r, i), (a = a ? void 0 : n) === n ? (B = t, t = n) : (V = t, t = function(e, t) {
				if (t === null) return e;
				let n = t[1];
				return n.operator === "reg" ? {
					type: "comparator",
					operator: "reg",
					left: e,
					right: n.right
				} : n.operator === "empty" ? {
					type: "comparator",
					operator: "empty",
					left: e,
					right: null
				} : {
					type: "comparator",
					operator: n.operator,
					left: e,
					right: n.right
				};
			}(r, i))), t === n && (t = lc()), t;
		}())), t;
	}
	function lc() {
		let e, t, r;
		return e = B, (t = lu()) === n ? (B = e, e = n) : ($(), (r = oc()) === n ? (B = e, e = n) : ($(), uu() === n ? (B = e, e = n) : (V = e, e = function(e) {
			return {
				type: "groupExpression",
				value: e
			};
		}(r)))), e === n && (e = uc()) === n && (e = rl()) === n && (e = B, (t = ru()) !== n && (V = e, t = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (e = t) === n && (e = B, (t = iu()) !== n && (V = e, t = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (e = t) === n && (e = B, (t = au()) !== n && (V = e, t = {
			type: "value",
			value: null,
			subtype: "null"
		}), e = t))), e;
	}
	function uc() {
		let t, r, i;
		return t = B, (r = function() {
			let t, r;
			return t = B, e.substr(B, 6) === o ? (r = o, B += 6) : (r = n, W === 0 && Y(st)), r !== n && (V = t, r = "length"), (t = r) === n && (t = B, e.substr(B, 5) === s ? (r = s, B += 5) : (r = n, W === 0 && Y(ct)), r !== n && (V = t, r = "count"), (t = r) === n && (t = B, e.substr(B, 5) === c ? (r = c, B += 5) : (r = n, W === 0 && Y(lt)), r !== n && (V = t, r = "match"), (t = r) === n && (t = B, e.substr(B, 6) === l ? (r = l, B += 6) : (r = n, W === 0 && Y(O)), r !== n && (V = t, r = "search"), (t = r) === n && (t = B, e.substr(B, 5) === u ? (r = u, B += 5) : (r = n, W === 0 && Y(ut)), r !== n && (V = t, r = "value"), t = r)))), t;
		}()) === n || lu() === n ? (B = t, t = n) : ($(), (i = function() {
			let e, t, r, i, a, o, s, c;
			if (e = B, (t = dc()) !== n) {
				for (r = [], i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = dc()) === n ? (B = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = dc()) === n ? (B = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				V = e, e = function(e, t) {
					return [e, ...t.map((e) => e[3])];
				}(t, r);
			} else B = e, e = n;
			return e;
		}()) === n && (i = null), $(), uu() === n ? (B = t, t = n) : (V = t, t = function(e, t) {
			return {
				type: "functionCall",
				name: e,
				args: t || []
			};
		}(r, i))), t;
	}
	function dc() {
		let e;
		return (e = el()) === n && (e = ol()), e;
	}
	function el() {
		let t, r, i, a, o, s, c, l, u = B * 91 + 21, d = G.get(u);
		if (d) return B = d.nextPos, d.result;
		if (t = B, (r = tl()) !== n) {
			for (i = [], a = B, o = $(), s = e.charAt(B), b.test(s) ? B++ : (s = n, W === 0 && Y(dt)), s === n ? (B = a, a = n) : (c = $(), (l = tl()) === n ? (B = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = B, o = $(), s = e.charAt(B), b.test(s) ? B++ : (s = n, W === 0 && Y(dt)), s === n ? (B = a, a = n) : (c = $(), (l = tl()) === n ? (B = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			V = t, t = function(e, t) {
				return t.length === 0 ? e : re(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "+" ? "plus" : "minus",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else B = t, t = n;
		return G.set(u, {
			nextPos: B,
			result: t
		}), t;
	}
	function tl() {
		let t, r, i, a, o, s, c, l;
		if (t = B, (r = nl()) !== n) {
			for (i = [], a = B, o = $(), s = e.charAt(B), x.test(s) ? B++ : (s = n, W === 0 && Y(en)), s === n ? (B = a, a = n) : (c = $(), (l = nl()) === n ? (B = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = B, o = $(), s = e.charAt(B), x.test(s) ? B++ : (s = n, W === 0 && Y(en)), s === n ? (B = a, a = n) : (c = $(), (l = nl()) === n ? (B = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			V = t, t = function(e, t) {
				return t.length === 0 ? e : re(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "*" ? "multi" : "div",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else B = t, t = n;
		return t;
	}
	function nl() {
		let e, t;
		return e = B, lu() === n ? (B = e, e = n) : ($(), (t = el()) === n ? (B = e, e = n) : ($(), uu() === n ? (B = e, e = n) : (V = e, e = function(e) {
			return {
				type: "groupOperation",
				value: e
			};
		}(t)))), e === n && (e = uc()) === n && (e = al()) === n && (e = rl()), e;
	}
	function rl() {
		let t, r;
		return t = B, ul() === n || (r = rc()) === n ? (B = t, t = n) : (V = t, t = function(e) {
			return {
				type: "root",
				next: ne(e)
			};
		}(r)), t === n && (t = B, function() {
			let t;
			return e.charCodeAt(B) === 64 ? (t = "@", B++) : (t = n, W === 0 && Y(on)), t;
		}() === n || (r = rc()) === n ? (B = t, t = n) : (V = t, t = function(e) {
			return {
				type: "current",
				next: ne(e)
			};
		}(r))), t;
	}
	function il() {
		let t, r;
		return (t = function() {
			let t, r, i, a, o, s, c;
			return t = B, du() === n ? (B = t, t = n) : ($(), (r = lu()) === n ? (B = t, t = n) : ($(), (i = oc()) === n ? (B = t, t = n) : ($(), uu() === n ? (B = t, t = n) : (a = B, W++, o = B, s = $(), c = e.charAt(B), y.test(c) ? B++ : (c = n, W === 0 && Y(ot)), c === n ? (B = o, o = n) : o = s = [s, c], W--, o === n ? a = n : (B = a, a = void 0), a === n ? (B = t, t = n) : (V = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(i)))))), t === n && (t = B, du() === n ? (B = t, t = n) : ($(), (r = oc()) === n ? (B = t, t = n) : (V = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(r)))), t;
		}()) === n && (t = function() {
			let e, t, r, i, a, o, s, c, l;
			return t = e = B, (r = nd()) === n ? (B = t, t = n) : (i = $(), t = r = [r, i]), t === n && (t = null), (r = cu()) === n ? (B = e, e = n) : (i = $(), a = B, (o = nd()) === n ? (B = a, a = n) : (s = $(), a = o = [o, s]), a === n && (a = null), o = B, (s = cu()) === n ? (B = o, o = n) : (c = $(), (l = nd()) === n && (l = null), o = s = [
				s,
				c,
				l
			]), o === n && (o = null), V = e, e = function(e, t, n) {
				return {
					type: "slices",
					start: e === null ? null : e[0],
					end: t === null ? null : t[0],
					step: n ? n[2] === null ? null : n[2] : null
				};
			}(t, a, o)), e;
		}()) === n && (t = B, (r = dl()) !== n && (V = t, r = { type: "wildcard" }), (t = r) === n && (t = B, (r = nd()) !== n && (V = t, r = function(e) {
			return {
				type: "numericLiteral",
				value: e
			};
		}(r)), (t = r) === n && (t = B, (r = rd()) !== n && (V = t, r = function(e) {
			return {
				type: "stringLiteral",
				value: cd(e)
			};
		}(r)), (t = r) === n && (t = B, (r = function() {
			let t, r, i, a, o, s;
			if (i = r = t = B, a = e.charAt(B), S.test(a) ? B++ : (a = n, W === 0 && Y(k)), a !== n) {
				for (o = [], s = cl(); s !== n;) o.push(s), s = cl();
				i = a = [a, o];
			} else B = i, i = n;
			if ((r = i === n ? i : e.substring(r, B)) !== n && (V = t, r = function(e) {
				return cd(e);
			}(r)), (t = r) === n) {
				if (r = t = B, i = [], a = e.charAt(B), te.test(a) ? B++ : (a = n, W === 0 && Y(nn)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(B), te.test(a) ? B++ : (a = n, W === 0 && Y(nn));
				else i = n;
				(r = i === n ? i : e.substring(r, B)) !== n && (V = t, r = function(e) {
					return cd(e);
				}(r)), (t = r) === n && (t = B, (r = ru()) !== n && (V = t, r = "true"), (t = r) === n && (t = B, (r = iu()) !== n && (V = t, r = "false"), (t = r) === n && (t = B, (r = au()) !== n && (V = t, r = "null"), t = r)));
			}
			return t;
		}()) !== n && (V = t, r = function(e) {
			return {
				type: "identifier",
				value: e
			};
		}(r)), t = r)))), t;
	}
	function al() {
		let t, r;
		return t = B, (r = ol()) !== n && (V = t, r = function(e) {
			return {
				type: "value",
				subtype: "string",
				value: e
			};
		}(r)), (t = r) === n && (t = B, (r = function() {
			let t, r, i, a, o, s;
			if (W++, t = B, e.charCodeAt(B) === 45 ? (r = "-", B++) : (r = n, W === 0 && Y(j)), r === n && (r = null), function() {
				let t, r, i, a;
				if (e.charCodeAt(B) === 48 ? (t = "0", B++) : (t = n, W === 0 && Y(da)), t === n) {
					if (t = B, r = e.charAt(B), ce.test(r) ? B++ : (r = n, W === 0 && Y(eo)), r !== n) {
						for (i = [], a = e.charAt(B), D.test(a) ? B++ : (a = n, W === 0 && Y(F)); a !== n;) i.push(a), a = e.charAt(B), D.test(a) ? B++ : (a = n, W === 0 && Y(F));
						t = r = [r, i];
					} else B = t, t = n;
				}
				return t;
			}() !== n) {
				if (i = B, e.charCodeAt(B) === 46 ? (a = ".", B++) : (a = n, W === 0 && Y(cn)), a !== n) {
					if (o = [], s = e.charAt(B), D.test(s) ? B++ : (s = n, W === 0 && Y(F)), s !== n) for (; s !== n;) o.push(s), s = e.charAt(B), D.test(s) ? B++ : (s = n, W === 0 && Y(F));
					else o = n;
					o === n ? (B = i, i = n) : i = a = [a, o];
				} else B = i, i = n;
				i === n && (i = null), (a = function() {
					let t, r, i, a, o;
					if (t = B, r = e.charAt(B), le.test(r) ? B++ : (r = n, W === 0 && Y(L)), r !== n) {
						if (i = e.charAt(B), b.test(i) ? B++ : (i = n, W === 0 && Y(dt)), i === n && (i = null), a = [], o = e.charAt(B), D.test(o) ? B++ : (o = n, W === 0 && Y(F)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(B), D.test(o) ? B++ : (o = n, W === 0 && Y(F));
						else a = n;
						a === n ? (B = t, t = n) : t = r = [
							r,
							i,
							a
						];
					} else B = t, t = n;
					return t;
				}()) === n && (a = null), V = t, t = function(e, t) {
					let n = parseFloat(cs());
					return !e && !t && (n < -0x1fffffffffffff || n > 0x1fffffffffffff) && ls("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
				}(i, a);
			} else B = t, t = n;
			return W--, t === n && (r = n, W === 0 && Y(ua)), t;
		}()) !== n && (V = t, r = function(e) {
			return {
				type: "value",
				subtype: "number",
				value: e
			};
		}(r)), (t = r) === n && (t = function() {
			let t, r;
			return t = B, function() {
				let t;
				return e.charCodeAt(B) === 123 ? (t = "{", B++) : (t = n, W === 0 && Y(si)), t;
			}() === n ? (B = t, t = n) : ($(), (r = function() {
				let e, t, r, i, a, o, s, c;
				if (e = B, (t = sl()) !== n) {
					for (r = [], i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = sl()) === n ? (B = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = sl()) === n ? (B = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					V = e, e = function(e, t) {
						return [e, ...t.map((e) => e[3])];
					}(t, r);
				} else B = e, e = n;
				return e;
			}()) === n && (r = null), $(), function() {
				let t;
				return e.charCodeAt(B) === 125 ? (t = "}", B++) : (t = n, W === 0 && Y(ci)), t;
			}() === n ? (B = t, t = n) : (V = t, t = function(e) {
				for (let [t] of e || []) cd(t);
				return {
					type: "value",
					subtype: "object",
					value: Object.fromEntries(e || [])
				};
			}(r))), t;
		}()) === n && (t = function() {
			let e, t;
			return e = B, ou() === n ? (B = e, e = n) : ($(), (t = function() {
				let e, t, r, i, a, o, s, c;
				if (e = B, (t = al()) !== n) {
					for (r = [], i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = al()) === n ? (B = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = B, a = $(), (o = X()) === n ? (B = i, i = n) : (s = $(), (c = al()) === n ? (B = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					V = e, e = function(e, t) {
						return [e.value, ...t.map((e) => e[3].value)];
					}(t, r);
				} else B = e, e = n;
				return e;
			}()) === n && (t = null), $(), su() === n ? (B = e, e = n) : (V = e, e = function(e) {
				return {
					type: "value",
					subtype: "array",
					value: e || []
				};
			}(t))), e;
		}()) === n && (t = B, (r = ru()) !== n && (V = t, r = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (t = r) === n && (t = B, (r = iu()) !== n && (V = t, r = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (t = r) === n && (t = B, (r = au()) !== n && (V = t, r = {
			type: "value",
			value: null,
			subtype: "null"
		}), t = r)))), t;
	}
	function ol() {
		let e, t;
		return W++, e = B, (t = rd()) !== n && (V = e, t = t), e = t, W--, e === n && (t = n, W === 0 && Y(tn)), e;
	}
	function sl() {
		let e, t, r;
		return e = B, (t = rd()) === n ? (B = e, e = n) : ($(), cu() === n ? (B = e, e = n) : ($(), (r = al()) === n ? (B = e, e = n) : (V = e, e = function(e, t) {
			return [e, t.value];
		}(t, r)))), e;
	}
	function cl() {
		let t, r, i, a;
		return t = e.charAt(B), C.test(t) ? B++ : (t = n, W === 0 && Y(A)), t === n && (t = B, e.charCodeAt(B) === 45 ? (r = "-", B++) : (r = n, W === 0 && Y(j)), r === n ? (B = t, t = n) : (i = B, W++, a = e.charAt(B), w.test(a) ? B++ : (a = n, W === 0 && Y(rn)), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i])), t;
	}
	function ll() {
		let t, r;
		return t = B, (r = function() {
			let t, r, i, a, o;
			if (r = t = B, (i = ed()) !== n) {
				for (a = [], o = td(); o !== n;) a.push(o), o = td();
				r = i = [i, a];
			} else B = r, r = n;
			return t = r === n ? r : e.substring(t, B);
		}()) !== n && (V = t, r = function(e) {
			return cd(e);
		}(r)), (t = r) === n && (t = B, (r = ru()) !== n && (V = t, r = "true"), (t = r) === n && (t = B, (r = iu()) !== n && (V = t, r = "false"), (t = r) === n && (t = B, (r = au()) !== n && (V = t, r = "null"), t = r))), t;
	}
	function ul() {
		let t;
		return e.charCodeAt(B) === 36 ? (t = "$", B++) : (t = n, W === 0 && Y(an)), t;
	}
	function dl() {
		let t;
		return e.charCodeAt(B) === 42 ? (t = "*", B++) : (t = n, W === 0 && Y(ln)), t;
	}
	function eu() {
		let t;
		return e.substr(B, 2) === "&&" ? (t = "&&", B += 2) : (t = n, W === 0 && Y(un)), t;
	}
	function tu() {
		let t;
		return e.substr(B, 2) === "||" ? (t = "||", B += 2) : (t = n, W === 0 && Y(dn)), t;
	}
	function nu() {
		let t;
		return e.charCodeAt(B) === 33 ? (t = "!", B++) : (t = n, W === 0 && Y(er)), t;
	}
	function ru() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === _ ? (r = _, B += 4) : (r = n, W === 0 && Y(ii)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
	}
	function iu() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === ee ? (r = ee, B += 5) : (r = n, W === 0 && Y(ai)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
	}
	function au() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === v ? (r = v, B += 4) : (r = n, W === 0 && Y(oi)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : t = r = [r, i]), t;
	}
	function ou() {
		let t;
		return e.charCodeAt(B) === 91 ? (t = "[", B++) : (t = n, W === 0 && Y(li)), t;
	}
	function su() {
		let t;
		return e.charCodeAt(B) === 93 ? (t = "]", B++) : (t = n, W === 0 && Y(ui)), t;
	}
	function cu() {
		let t;
		return e.charCodeAt(B) === 58 ? (t = ":", B++) : (t = n, W === 0 && Y(di)), t;
	}
	function X() {
		let t;
		return e.charCodeAt(B) === 44 ? (t = ",", B++) : (t = n, W === 0 && Y(M)), t;
	}
	function lu() {
		let t;
		return e.charCodeAt(B) === 40 ? (t = "(", B++) : (t = n, W === 0 && Y(ea)), t;
	}
	function uu() {
		let t;
		return e.charCodeAt(B) === 41 ? (t = ")", B++) : (t = n, W === 0 && Y(ta)), t;
	}
	function du() {
		let t;
		return e.charCodeAt(B) === 63 ? (t = "?", B++) : (t = n, W === 0 && Y(na)), t;
	}
	function ed() {
		let t, r, i;
		return t = e.charAt(B), ae.test(t) ? B++ : (t = n, W === 0 && Y(sa)), t === n && (t = B, r = e.charAt(B), oe.test(r) ? B++ : (r = n, W === 0 && Y(ca)), r === n ? (B = t, t = n) : (i = e.charAt(B), se.test(i) ? B++ : (i = n, W === 0 && Y(la)), i === n ? (B = t, t = n) : t = r = [r, i])), t;
	}
	function td() {
		let t;
		return (t = ed()) === n && (t = e.charAt(B), D.test(t) ? B++ : (t = n, W === 0 && Y(F))), t;
	}
	function nd() {
		let t, r, i, a, o, s;
		if (W++, t = B, e.charCodeAt(B) === 48 ? (r = "0", B++) : (r = n, W === 0 && Y(da)), r === n) {
			if (r = B, e.charCodeAt(B) === 45 ? (i = "-", B++) : (i = n, W === 0 && Y(j)), i === n && (i = null), a = e.charAt(B), ce.test(a) ? B++ : (a = n, W === 0 && Y(eo)), a !== n) {
				for (o = [], s = e.charAt(B), D.test(s) ? B++ : (s = n, W === 0 && Y(F)); s !== n;) o.push(s), s = e.charAt(B), D.test(s) ? B++ : (s = n, W === 0 && Y(F));
				r = i = [
					i,
					a,
					o
				];
			} else B = r, r = n;
		}
		return r !== n && (V = t, r = function() {
			let e = parseInt(cs(), 10);
			return (e < -0x1fffffffffffff || e > 0x1fffffffffffff) && ls("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
		}()), t = r, W--, t === n && (r = n, W === 0 && Y(I)), t;
	}
	function rd() {
		let t, r, i, a;
		if (W++, t = B, e.charCodeAt(B) === 34 ? (r = "\"", B++) : (r = n, W === 0 && Y(to)), r !== n) {
			for (i = [], a = id(); a !== n;) i.push(a), a = id();
			e.charCodeAt(B) === 34 ? (a = "\"", B++) : (a = n, W === 0 && Y(to)), a === n ? (B = t, t = n) : (V = t, t = i.join(""));
		} else B = t, t = n;
		if (t === n) {
			if (t = B, e.charCodeAt(B) === 39 ? (r = "'", B++) : (r = n, W === 0 && Y(R)), r !== n) {
				for (i = [], a = ad(); a !== n;) i.push(a), a = ad();
				e.charCodeAt(B) === 39 ? (a = "'", B++) : (a = n, W === 0 && Y(R)), a === n ? (B = t, t = n) : (V = t, t = i.join(""));
			} else B = t, t = n;
		}
		return W--, t === n && (r = n, W === 0 && Y(tn)), t;
	}
	function id() {
		let t, r, i;
		return r = t = B, W++, i = e.charAt(B), ue.test(i) ? B++ : (i = n, W === 0 && Y(no)), W--, i === n ? r = void 0 : (B = r, r = n), r === n || (i = od()) === n ? (B = t, t = n) : (V = t, t = i), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n ? (B = t, t = n) : (e.charCodeAt(B) === 34 ? (i = "\"", B++) : (i = n, W === 0 && Y(to)), i === n ? (B = t, t = n) : (V = t, t = "\"")), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n || (i = sd()) === n ? (B = t, t = n) : (V = t, t = i))), t;
	}
	function ad() {
		let t, r, i;
		return r = t = B, W++, i = e.charAt(B), de.test(i) ? B++ : (i = n, W === 0 && Y(ro)), W--, i === n ? r = void 0 : (B = r, r = n), r === n || (i = od()) === n ? (B = t, t = n) : (V = t, t = i), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n ? (B = t, t = n) : (e.charCodeAt(B) === 39 ? (i = "'", B++) : (i = n, W === 0 && Y(R)), i === n ? (B = t, t = n) : (V = t, t = "'")), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r === n || (i = sd()) === n ? (B = t, t = n) : (V = t, t = i))), t;
	}
	function od() {
		let t, r, i, a;
		return t = e.charAt(B), et.test(t) ? B++ : (t = n, W === 0 && Y(io)), t === n && (r = t = B, i = e.charAt(B), oe.test(i) ? B++ : (i = n, W === 0 && Y(ca)), i === n ? (B = r, r = n) : (a = e.charAt(B), se.test(a) ? B++ : (a = n, W === 0 && Y(la)), a === n ? (B = r, r = n) : r = i = [i, a]), t = r === n ? r : e.substring(t, B)), t;
	}
	function sd() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && Y(P)), r !== n && (V = t, r = "\\"), (t = r) === n && (t = B, e.charCodeAt(B) === 47 ? (r = "/", B++) : (r = n, W === 0 && Y(N)), r !== n && (V = t, r = "/"), (t = r) === n && (t = B, e.charCodeAt(B) === 98 ? (r = "b", B++) : (r = n, W === 0 && Y(ao)), r !== n && (V = t, r = "\b"), (t = r) === n && (t = B, e.charCodeAt(B) === 102 ? (r = "f", B++) : (r = n, W === 0 && Y(oo)), r !== n && (V = t, r = "\f"), (t = r) === n && (t = B, e.charCodeAt(B) === 110 ? (r = "n", B++) : (r = n, W === 0 && Y(so)), r !== n && (V = t, r = "\n"), (t = r) === n && (t = B, e.charCodeAt(B) === 114 ? (r = "r", B++) : (r = n, W === 0 && Y(co)), r !== n && (V = t, r = "\r"), (t = r) === n && (t = B, e.charCodeAt(B) === 116 ? (r = "t", B++) : (r = n, W === 0 && Y(lo)), r !== n && (V = t, r = "	"), (t = r) === n && (t = B, e.charCodeAt(B) === 117 ? (r = "u", B++) : (r = n, W === 0 && Y(uo)), r === n ? (B = t, t = n) : (a = i = B, o = e.charAt(B), tt.test(o) ? B++ : (o = n, W === 0 && Y(es)), o === n ? (B = a, a = n) : (s = e.charAt(B), nt.test(s) ? B++ : (s = n, W === 0 && Y(z)), s === n || (c = Z()) === n || (l = Z()) === n ? (B = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		]), (i = a === n ? a : e.substring(i, B)) === n ? (B = t, t = n) : (e.substr(B, 2) === "\\u" ? (a = "\\u", B += 2) : (a = n, W === 0 && Y(ts)), a === n ? (B = t, t = n) : (s = o = B, c = e.charAt(B), tt.test(c) ? B++ : (c = n, W === 0 && Y(es)), c === n ? (B = s, s = n) : (l = e.charAt(B), rt.test(l) ? B++ : (l = n, W === 0 && Y(ns)), l === n || (u = Z()) === n || (d = Z()) === n ? (B = s, s = n) : s = c = [
			c,
			l,
			u,
			d
		]), (o = s === n ? s : e.substring(o, B)) === n ? (B = t, t = n) : (V = t, t = function(e, t) {
			return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
		}(i, o))))), t === n && (t = B, e.charCodeAt(B) === 117 ? (r = "u", B++) : (r = n, W === 0 && Y(uo)), r === n ? (B = t, t = n) : (a = i = B, (o = Z()) === n || (s = Z()) === n || (c = Z()) === n || (l = Z()) === n ? (B = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		], (i = a === n ? a : e.substring(i, B)) === n ? (B = t, t = n) : (V = B, a = function(e) {
			let t = parseInt(e, 16);
			return t >= 55296 && t <= 57343;
		}(i), (a = a ? n : void 0) === n ? (B = t, t = n) : (V = t, t = function(e) {
			return String.fromCharCode(parseInt(e, 16));
		}(i)))))))))))), t;
	}
	function Z() {
		let t;
		return t = e.charAt(B), it.test(t) ? B++ : (t = n, W === 0 && Y(rs)), t;
	}
	function Q() {
		let t;
		return t = e.charAt(B), C.test(t) ? B++ : (t = n, W === 0 && Y(A)), t;
	}
	function $() {
		let t, r;
		for (W++, t = [], r = e.charAt(B), at.test(r) ? B++ : (r = n, W === 0 && Y(is)); r !== n;) t.push(r), r = e.charAt(B), at.test(r) ? B++ : (r = n, W === 0 && Y(is));
		return W--, t;
	}
	function cd(e) {
		return e.length > 1e3 && ls("Member name too long (maximum 1000 characters)"), e;
	}
	K = a();
	let ld = K !== n && B === e.length;
	function ud() {
		throw K !== n && B < e.length && Y({ type: "end" }), function(e, t, n) {
			return new ie(ie.buildMessage(e, t), e, t, n);
		}(ss, U < e.length ? us(U) : null, U < e.length ? tc(U, U + 1) : tc(U, U));
	}
	if (t.peg$library) return {
		peg$result: K,
		peg$currPos: B,
		peg$FAILED: n,
		peg$maxFailExpected: ss,
		peg$maxFailPos: U,
		peg$success: ld,
		peg$throw: ld ? void 0 : ud
	};
	if (ld) return K;
	ud();
}
var oe = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), se = {
	length: {
		args: ["value"],
		logical: !1
	},
	count: {
		args: ["nodes"],
		logical: !1
	},
	value: {
		args: ["nodes"],
		logical: !1
	},
	match: {
		args: ["value", "value"],
		logical: !0
	},
	search: {
		args: ["value", "value"],
		logical: !0
	}
}, D = (e) => {
	throw new d(1, 1, e);
}, ce = (e) => e.type === "root" || e.type === "current", le = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
}, ue = /* @__PURE__ */ new Set([
	"(",
	")",
	"*",
	"+",
	"-",
	".",
	"?",
	"[",
	"\\",
	"]",
	"^",
	"n",
	"r",
	"t",
	"{",
	"|",
	"}"
]), de = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), et = (e) => e >= 55296 && e <= 56319, tt = (e) => e >= 56320 && e <= 57343, nt = (e) => e !== void 0 && e >= "0" && e <= "9", rt = (e, t) => {
	let n = e.charCodeAt(t);
	return et(n) && tt(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : et(n) || tt(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, it = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !ue.has(n) ? null : n === "n" ? {
		text: "\\n",
		length: 2,
		code: 10
	} : n === "r" ? {
		text: "\\r",
		length: 2,
		code: 13
	} : n === "t" ? {
		text: "\\t",
		length: 2,
		code: 9
	} : {
		text: "\\" + n,
		length: 2,
		code: n.charCodeAt(0)
	};
}, at = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return de.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, ot = (e, t) => {
	let n = e[t];
	return n === "\\" ? it(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : rt(e, t);
}, st = (e, t) => {
	let n = t + 1, r = "[";
	e[n] === "^" && (r += "^", n++);
	let i = !0;
	for (;;) {
		let a = e[n];
		if (a === void 0) return null;
		if (a === "]") return i ? null : {
			text: r + "]",
			length: n + 1 - t
		};
		if (a === "-") {
			if (!i && e[n + 1] !== "]") return null;
			r += "-", n++, i = !1;
			continue;
		}
		if (i = !1, a === "\\" && (e[n + 1] === "p" || e[n + 1] === "P")) {
			let t = at(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = ot(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = ot(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, ct = (e, t) => {
	let n = t + 1, r = n;
	for (; nt(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; nt(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, lt = (e) => {
	let t = "", n = 0, r = !1, i = 0;
	for (; i < e.length;) {
		let a = e[i];
		switch (a) {
			case "|":
				t += "|", r = !1, i++;
				continue;
			case "(":
				n++, t += "(", r = !1, i++;
				continue;
			case ")":
				if (n === 0) return null;
				n--, t += ")", r = !0, i++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!r) return null;
				t += a, r = !1, i++;
				continue;
			case "{": {
				let n = r ? ct(e, i) : null;
				if (n === null) return null;
				t += n.text, r = !1, i += n.length;
				continue;
			}
			case ".":
				t += ".", i++;
				break;
			case "[": {
				let n = st(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
				break;
			}
			case "\\":
				if (e[i + 1] === "p" || e[i + 1] === "P") {
					let n = at(e, i);
					if (n === null) return null;
					t += n.text, i += n.length;
				} else {
					let n = it(e, i);
					if (n === null) return null;
					t += n.text === "\\-" ? "-" : n.text, i += n.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let n = rt(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
			}
		}
		r = !0;
	}
	return n === 0 ? t : null;
}, O = 1e3, ut = 1e3, dt = 16, en = /^[dgimsuy]*$/, tn = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, k = class extends Error {}, nn = 0, A = 1, j = 2, rn = 3, an = 4, on = 5, sn = n(2, 31) - 1, cn = (e, t) => {
	let n = e.op.length, r = e.scratch ?? {
		clist: new Int32Array(n),
		nlist: new Int32Array(n),
		onList: new Int32Array(n),
		stack: new Int32Array(n),
		atomGen: new Int32Array(e.atoms.length),
		atomHit: new Uint8Array(e.atoms.length),
		gen: 0,
		step: 0
	};
	return e.scratch = void 0, (r.gen > sn - t - 2 || r.step > sn - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, ln = /* @__PURE__ */ new Set([
	"^",
	"$",
	"\\",
	".",
	"*",
	"+",
	"?",
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	"|",
	"/"
]), un = /^\{(\d+)(?:,(\d*))?\}/, dn = /^[0-9a-fA-F]{4}/, er = /^\(\?([ims]*)(?:-([ims]*))?:/, tr = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, nr = class {
	constructor(e, t, n, r = !1) {
		this.src = e, this.unicode = t, this.iregexp = r, this.i = 0, this.mods = {
			i: n.includes("i"),
			m: n.includes("m"),
			s: n.includes("s")
		};
	}
	atom(e, t) {
		return {
			t: "atom",
			src: e,
			literal: t,
			mods: this.mods
		};
	}
	parse() {
		let e = this.parseAlt();
		if (this.i < this.src.length) throw new k("unexpected character");
		return e;
	}
	parseAlt() {
		let e = [this.parseSeq()];
		for (; this.src[this.i] === "|";) this.i++, e.push(this.parseSeq());
		return e.length === 1 ? e[0] : {
			t: "alt",
			alts: e
		};
	}
	parseSeq() {
		let e = [];
		for (; this.i < this.src.length && this.src[this.i] !== "|" && this.src[this.i] !== ")";) e.push(this.parseTerm());
		return e.length === 1 ? e[0] : {
			t: "cat",
			items: e
		};
	}
	parseTerm() {
		let e = this.src[this.i];
		return e === "^" ? (this.i++, {
			t: "bol",
			multiline: this.mods.m
		}) : e === "$" ? (this.i++, {
			t: "eol",
			multiline: this.mods.m
		}) : this.parseQuantifier(this.parseAtom());
	}
	parseAtom() {
		let { src: e } = this, t = this.i, n = e[t];
		if (n === "(") {
			let n = this.mods;
			if (e[t + 1] === "?") {
				let r = er.exec(e.slice(t, t + 12));
				if (!r) throw new k("lookaround or named group");
				let i = u({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new k("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new k("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new k("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(ln.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new k("trailing backslash");
		if (r === "b" || r === "B") throw new k("word boundary");
		if (r >= "1" && r <= "9") throw new k("backreference");
		if (r === "0") {
			if (n) return 2;
			let r = 2;
			for (; r < 4 && /[0-7]/.test(t[e + r] ?? "");) r++;
			return r;
		}
		if (r === "c") return 3;
		if (r === "x" && /^[0-9a-fA-F]{2}/.test(t.slice(e + 2))) return 4;
		if (n && (r === "p" || r === "P" || r === "u") && t[e + 2] === "{") {
			let n = t.indexOf("}", e + 3);
			if (n === -1) throw new k("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && dn.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (dn.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = 1e400, this.i++;
		else if (n === "+") r = 1, i = 1e400, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = un.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? 1e400 : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > O || i !== 1e400 && i > O) throw new k("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, rr = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= O) throw new k("pattern too large");
		return this.op.push(e), this.x.push(t), this.y.push(n), this.op.length - 1;
	}
	atomId(e) {
		let t = (e.mods.i ? "i" : "") + (e.mods.s ? "s" : "") + (this.unicode ? "u" : ""), n = `${t}/${e.src}`, r = this.atomIds.get(n);
		return r === void 0 && (r = this.atoms.length, this.atoms.push({
			re: RegExp(`^(?:${e.src})$`, t),
			literal: e.mods.i ? void 0 : e.literal
		}), this.atomIds.set(n, r)), r;
	}
	finish() {
		this.emit(on);
	}
	compile(e) {
		if (++this.work > 4 * O) throw new k("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(nn, this.atomId(e));
				return;
			case "bol":
				this.emit(rn, +!!e.multiline);
				return;
			case "eol":
				this.emit(an, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(A);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(j)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === 1e400) {
					let t = this.emit(A);
					this.x[t] = t + 1, this.compile(e.node), this.emit(j, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(A);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
		}
	}
}, ir = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new nr(e, r, t, n).parse(), a = new rr(r);
		return a.compile(i), a.finish(), {
			op: a.op,
			x: a.x,
			y: a.y,
			atoms: a.atoms,
			unicode: r,
			sticky: t.includes("y")
		};
	} catch (e) {
		if (e instanceof RangeError) throw e;
		return null;
	}
}, ar = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: h, stack: g, atomGen: _, atomHit: ee } = r, v = r.gen, y = r.step;
	r.gen = v + t.length + 2, r.step = y + t.length + 2;
	let b = 0, x = !1, S = (e, n, r) => {
		let s = 0;
		g[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = g[--s];
			if (h[r] !== v) switch (h[r] = v, ++c === 64 && (u(c), c = 0), i[r]) {
				case nn:
					e[n++] = r;
					break;
				case on: return u(c), x = !0, n;
				case j:
					g[s++] = a[r];
					break;
				case A:
					g[s++] = o[r], g[s++] = a[r];
					break;
				case rn:
					(b === 0 || a[r] === 1 && tr(t.charCodeAt(b - 1))) && (g[s++] = r + 1);
					break;
				case an: (b === t.length || a[r] === 1 && tr(t.charCodeAt(b))) && (g[s++] = r + 1);
			}
		}
		return u(c), n;
	};
	if (v++, p = S(d, 0, 0), x) return !0;
	for (; b < t.length;) {
		if (p === 0 && l) return !1;
		let e = (c ? t.codePointAt(b) : t.charCodeAt(b)) > 65535 ? 2 : 1, n = t.slice(b, b + e), r = y + b + 1;
		v++, m = 0, b += e;
		for (let e = 0; e < p; e++) {
			let t = d[e], i = a[t];
			if (_[i] !== r) {
				_[i] = r;
				let e = s[i];
				ee[i] = (e.literal === void 0 ? e.re.test(n) : e.literal === n) ? 1 : 0;
			}
			if (ee[i] === 1 && (m = S(f, m, t + 1), x)) return !0;
		}
		if (!l && (m = S(f, m, 0), x)) return !0;
		let i = d;
		d = f, f = i, p = m;
	}
	return !1;
}, or = (e, t, n) => {
	let r = cn(e, t.length);
	try {
		return ar(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, sr = 256, cr = /* @__PURE__ */ new Map(), lr = 0, ur = (e, t, n, r, i = !1) => {
	if (e.length > ut || t.length > 7 || !en.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = cr.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = tn(s) > dt ? null : ir(n ? `^(?:${s})$` : s, t, i);
	lr >= sr && (cr.clear(), lr = 0);
	let l = cr.get(s);
	return l === void 0 && cr.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), lr++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, dr = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), or(e, t, n);
}, ei = class {
	constructor(e) {
		this.nodes = e;
	}
}, ti = (e) => {
	let t = !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\" && n + 1 < e.length) {
			let r = e[n + 1];
			if ((r === "b" || r === "B") && !t) return !0;
			n++;
		} else r === "[" && !t ? t = !0 : r === "]" && t && (t = !1);
	}
	return !1;
}, ni = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\") {
			let n = e[t + 1];
			if (n >= "1" && n <= "9") return !1;
			t++;
		} else if (n === "(" && e[t + 1] === "?") {
			let n = e[t + 2];
			if (n === "=" || n === "!") return !1;
			if (n === "<") {
				let n = e[t + 3];
				if (n === "=" || n === "!" || /[a-zA-Z]/.test(n ?? "")) return !1;
			}
		}
	}
	return !ti(e);
}, ri = 256, ii = /* @__PURE__ */ new Map(), ai = (e, t) => {
	let n = ii.get(e);
	return n === void 0 && (n = ni(e), ii.size >= ri && ii.clear(), ii.set(Array.from(e).join(""), n)), t(e.length), n;
}, oi = /* @__PURE__ */ new Map(), si = (e, t) => {
	let n = oi.get(e);
	return n === void 0 && ((n = lt(e)) !== null && (n = Array.from(n).join("")), oi.size >= ri && oi.clear(), oi.set(Array.from(e).join(""), n)), t(e.length), n;
}, ci = 256, li = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > ut) c = null;
		else if (o) {
			let n = si(e, i);
			c = n === null ? null : ur(n, t, r, i, !0);
		} else c = ai(e, i) ? ur(e, t, r, i) : null;
		s !== void 0 && (s.size >= ci && s.clear(), s.set(a, c));
	}
	return c !== null && dr(c, n, i);
}, ui = {
	length: (e, t) => {
		let n = e[0];
		if (T(n)) {
			t(n.length);
			let e = n.length;
			for (let t = 0; t < n.length - 1; t++) {
				let r = n.charCodeAt(t);
				if (r >= 55296 && r <= 56319) {
					let r = n.charCodeAt(t + 1);
					r >= 56320 && r <= 57343 && (e--, t++);
				}
			}
			return e;
		}
		if (S(n)) return b(n);
		if (C(n)) {
			let e = y(n);
			return t(e.length), e.length;
		}
	},
	count: (e) => e[0].nodes.length,
	match: (e, t, n) => {
		let r = e[0], i = e[1];
		return !T(r) || !T(i) ? !1 : li(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !T(r) || !T(i) ? !1 : li(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, di = (e, t, n = p) => e === void 0 && t === void 0 || h(e, t, n), r = (e, t, n = p) => !h(e, t, n), ea = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, ta = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return ea(n) - ea(i);
	}
	return e.length - t.length;
}, na = (e, t, n = p) => w(e) && w(t) ? e < t : T(e) && T(t) ? (n(Math.min(e.length, t.length)), ta(e, t) < 0) : !1, ra = (e, t, n = p) => na(e, t, n) || di(e, t, n), N = (e, t, n = p) => w(e) && w(t) ? e > t : T(e) && T(t) ? (n(Math.min(e.length, t.length)), ta(e, t) > 0) : !1, ia = (e, t, n = p) => N(e, t, n) || di(e, t, n), P = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, aa = (e, t, n) => {
	let r = b(e);
	for (let i = 0; i < r; i++) {
		let r = _(e, i);
		if (n(1 + P(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, oa = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, sa = (e) => typeof e == "string" && e.length + 1 > ee, ca = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = b(e);
	for (let n = 0; n < a; n++) {
		let r = _(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), sa(r) ? i.long.push(r) : i.set.add(oa(r));
	}
	return n?.set(e, i), i;
}, la = ({ set: e, long: t }, n, r) => {
	if (sa(n)) {
		for (let e of t) if (r(1 + P(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(oa(n)));
}, F = (e, t, n) => {
	let r = b(e);
	for (let i = 0; i < r; i++) if (n(), g(e, i) && t(e[i])) return !0;
	return !1;
}, ua = {
	eq: di,
	ne: r,
	lt: na,
	le: ra,
	gt: N,
	ge: ia,
	in: (e, t, n = p) => S(t) ? aa(t, e, n) !== -1 : !1,
	nin: (e, t, n = p) => S(t) ? aa(t, e, n) === -1 : !1,
	subsetof: (e, t, n = p, r) => {
		if (!S(e) || !S(t)) return !1;
		let i = ca(t, n, r);
		return !F(e, (e) => !la(i, e, n), n);
	},
	anyof: (e, t, n = p, r) => {
		if (!S(e) || !S(t)) return !1;
		let i = ca(t, n, r);
		return F(e, (e) => la(i, e, n), n);
	},
	noneof: (e, t, n = p, r) => {
		if (!S(e) || !S(t)) return !1;
		let i = ca(t, n, r);
		return !F(e, (e) => la(i, e, n), n);
	},
	sizeof: (e, t) => !S(e) && !T(e) || !S(t) && !T(t) ? !1 : (S(e) ? b(e) : e.length) === (S(t) ? b(t) : t.length),
	size: (e, t) => !S(e) && !T(e) || !w(t) ? !1 : (S(e) ? b(e) : e.length) === t
}, da = (e, t, n, r = p, i) => !T(e) || !T(t) ? !1 : li(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), eo = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), I = (e, t) => e.concat(`[${t}]`), L = (e, t) => e < 0 ? t + e : e, to = (e, t) => {
	let n = b(e), r = L(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: g(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, R = (e, t) => {
	for (let n of t) e.push(n);
}, no = 1e6, ro = 100, io = 1e6, ao = 20, oo = 1e4, so = 1e4, co = class {
	constructor(e) {
		this.weight = 0, this.nodes = 0, this.stringPositions = 0, this.done = !1, this.seen = /* @__PURE__ */ new Set(), this.frames = [], this.visit(e);
	}
	advance(e) {
		let t = this.nodes + e, { frames: n } = this;
		for (; n.length > 0 && this.nodes < t;) {
			let e = n[n.length - 1];
			if (e.i >= e.length) {
				n.pop();
				continue;
			}
			let t = e.i++;
			if (e.keys === null) {
				let n = e.container;
				if (e.indices !== null) {
					let r = Number(e.indices[t]);
					g(n, r) && this.visit(n[r]);
				} else if (g(n, t)) this.visit(n[t]);
				else if (++e.holes > so) {
					let r = e.length, i = Object.getOwnPropertyNames(n).filter((e) => {
						let n = Number(e);
						return Number.isInteger(n) && n > t && n < r && String(n) === e;
					});
					e.indices = i, e.length = i.length, e.i = 0;
				}
			} else {
				let n = e.container, r = e.keys[t];
				if (!g(n, r)) continue;
				this.weight += r.length, this.visit(n[r]);
			}
		}
		n.length === 0 && (this.done = !0);
	}
	visit(e) {
		if (this.nodes++, this.weight += typeof e == "string" ? 1 + e.length : 1, typeof e == "string" && (this.stringPositions += 1 + e.length), typeof e == "object" && e && !this.seen.has(e)) {
			if (this.seen.add(e), S(e)) this.frames.push({
				container: e,
				keys: null,
				indices: null,
				length: b(e),
				i: 0,
				holes: 0
			});
			else if (C(e)) {
				let t = Object.keys(e);
				this.frames.push({
					container: e,
					keys: t,
					indices: null,
					length: t.length,
					i: 0,
					holes: 0
				});
			}
		}
	}
}, lo = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, eo(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = eo(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = b(e);
			for (let r = 0; r < n; r++) this.tick(), g(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new co(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(oo, Math.ceil((this.retained - this.retainedLimit) / ao))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new f(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(no, ro * e.weight) + t, this.retainedLimit = Math.max(io, ao * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new co(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(oo, Math.ceil((this.steps - this.stepLimit) / ro))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
					if (this.raiseLimits(e), this.steps <= this.stepLimit) return;
				}
				throw new f(`Query exceeded ${this.stepLimit} evaluation steps`);
			}
		}, {
			regexProgram: (e) => {
				this.largestRegexProgram = Math.max(this.largestRegexProgram, e);
			},
			regexWork: (e) => {
				this.regexSteps += e, this.tick(e);
			},
			regexSites: /* @__PURE__ */ new Map()
		}), this.readsCurrent = /* @__PURE__ */ new WeakMap(), this.invariantResults = /* @__PURE__ */ new Map(), this.isInvariant = (e) => (this.readsCurrent.has(e) || this.classify(e), !this.readsCurrent.get(e)), this.classify = (e) => {
			let t = this.readsCurrent, n = [], r = (e) => {
				if (typeof e != "object" || !e) return !1;
				let r = t.get(e);
				if (r !== void 0) return r;
				let i = e.type;
				if (i === "current") return t.set(e, !0), !0;
				if (i === "filterExpression" || i === "value") return t.set(e, !1), !1;
				let a = Object.values(e);
				n.push({
					node: e,
					children: a,
					i: 0,
					reads: !1
				});
			};
			for (r(e); n.length > 0;) {
				let e = n[n.length - 1];
				e.i < e.children.length ? r(e.children[e.i++]) === !0 && (e.reads = !0) : (t.set(e.node, e.reads), n.pop(), e.reads && n.length > 0 && (n[n.length - 1].reads = !0));
			}
		}, this.memoInvariant = (e, t) => {
			if (!this.isInvariant(e)) return t();
			if (this.invariantResults.has(e)) return this.invariantResults.get(e);
			let n = t();
			return this.invariantResults.set(e, n), n;
		}, this.handleRootQuery = (e, t) => {
			if (this.rootQueryCache.has(e)) return this.rootQueryCache.get(e);
			let n = this.handleSubscript(this.rootPayload, t);
			return this.rootQueryCache.set(e, n), n;
		}, this.handleIdentifier = (e, t) => this.selectMember(e, t), this.handleStringLiteral = (e, t) => this.selectMember(e, t), this.selectMember = ({ value: e, paths: t }, n) => {
			if (!C(e)) return;
			let r = this.canonicalName(n, n.value);
			if (g(e, r)) return {
				value: e[r],
				paths: this.formatStringLiteralPath(t, r)
			};
		}, this.handleWildcard = ({ value: e, paths: t }) => {
			if (S(e)) {
				let n = [];
				return this.forEachElement(e, (e, r) => {
					this.retain(), n.push({
						value: e,
						paths: I(t, r)
					});
				}), n;
			}
			if (C(e)) {
				let n = y(e);
				this.tick(n.length);
				let r = [];
				for (let i of n) g(e, i) && (this.retain(), r.push({
					value: e[i],
					paths: this.formatStringLiteralPath(t, i)
				}));
				return r;
			}
			return [];
		}, this.handleNumericLiteral = ({ value: e, paths: t }, n) => {
			if (!S(e)) return;
			let r = to(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: I(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (S(e)) {
				let r = to(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: I(t, r.index)
				} : void 0;
			}
			if (C(e)) {
				let r = String(n.value);
				return g(e, r) ? {
					value: e[r],
					paths: this.formatStringLiteralPath(t, r)
				} : void 0;
			}
		}, this.handleSlices = ({ value: e, paths: t }, n) => {
			if (!S(e)) return [];
			let r = b(e), i = n.step ?? 1, a, o, s, c;
			if (i === 0) return [];
			i > 0 ? (a = n.start === null ? 0 : L(n.start, r), o = n.end === null ? r : L(n.end, r)) : (a = n.start === null ? r - 1 : L(n.start, r), o = n.end === null ? -r - 1 : L(n.end, r)), i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: g(e, u) ? e[u] : void 0,
				paths: I(t, u)
			}), u += i;
			return l;
		}, this.handleUnions = (e, t) => {
			let n = [];
			for (let r of t.values) switch (this.tick(), r.type) {
				case "identifier":
					if (C(e.value)) {
						let t = this.handleIdentifier(e, r);
						E(t) && (this.retain(), n.push(t));
					}
					break;
				case "stringLiteral":
					if (C(e.value)) {
						let t = this.handleStringLiteral(e, r);
						E(t) && (this.retain(), n.push(t));
					}
					break;
				case "numericLiteral":
					if (S(e.value)) {
						let t = this.handleNumericLiteral(e, r);
						E(t) && (this.retain(), n.push(t));
					}
					break;
				case "wildcard":
					R(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": R(n, this.handleBracketExpressionContent(e, r));
			}
			return n;
		}, this.handleDotdot = (e, t) => {
			let n = [];
			return this.collectDotdot(e, t, n), n;
		}, this.collectDotdot = (e, t, n) => {
			let r = t.value, i = [];
			this.tick();
			let a = e;
			for (; a !== void 0;) {
				let e = a.value;
				switch (r.type) {
					case "bracketMember": {
						let e = this.handleBracketMemberContent(a, r.value);
						E(e) && (this.retain(), n.push(e));
						break;
					}
					case "bracketExpression":
						R(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						R(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						E(e) && (this.retain(), n.push(e));
					}
				}
				if (C(e)) {
					let t = y(e);
					this.tick(t.length), i.push({
						parent: a,
						keys: t,
						length: t.length,
						i: 0
					});
				} else S(e) && i.push({
					parent: a,
					keys: null,
					length: b(e),
					i: 0
				});
				for (a = void 0; i.length > 0;) {
					let e = i[i.length - 1];
					if (e.i >= e.length) {
						i.pop();
						continue;
					}
					let t = e.i++;
					if (e.keys === null) {
						this.tick();
						let n = e.parent.value;
						if (!g(n, t)) continue;
						a = {
							value: n[t],
							paths: I(e.parent.paths, t)
						};
					} else {
						let n = e.parent.value, r = e.keys[t];
						if (!g(n, r)) continue;
						a = {
							value: n[r],
							paths: this.formatStringLiteralPath(e.parent.paths, r)
						};
					}
					break;
				}
			}
		}, this.handleOperationContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "root": return this.handleRootQuery(t, t.next);
				case "current": return this.handleSubscript(e, t.next);
				case "value": return {
					value: t.value,
					paths: e.paths
				};
				case "groupOperation": return this.memoInvariant(t, () => this.handleOperationContent(e, t.value));
				case "functionCall": return {
					value: this.handleFunctionCall(e, t),
					paths: e.paths
				};
				case "operation": {
					let n = [], r = t;
					for (; r.type === "operation";) n.push({
						operator: r.operator,
						right: r.right
					}), r = r.left;
					let i = this.handleOperationContent(e, r)?.value;
					this.tick(n.length);
					for (let t = n.length - 1; t >= 0; t--) {
						let r = this.handleOperationContent(e, n[t].right)?.value;
						if (!w(i) || !w(r)) i = void 0;
						else switch (n[t].operator) {
							case "plus":
								i += r;
								break;
							case "minus":
								i -= r;
								break;
							case "div":
								i = r === 0 ? void 0 : i / r;
								break;
							case "multi": i *= r;
						}
					}
					return w(i) ? {
						value: i,
						paths: e.paths
					} : void 0;
				}
			}
		}, this.handleComparator = (e, t) => this.memoInvariant(t, () => this.evaluateComparator(e, t)), this.evaluateComparator = (e, t) => {
			let n = this.handleOperationContent(e, t.left)?.value;
			if (t.operator === "empty") return !S(n) && !T(n) ? !1 : (S(n) ? b(n) : n.length) === 0;
			if (t.operator === "reg") return da(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = ua[t.operator];
			if (i) {
				let e = this.isInvariant(t.right) ? this.siteSetCache(t.right) : void 0;
				return i(n, r, this.tick, e);
			}
			return !1;
		}, this.handleLogicalExpression = (e, t) => this.memoInvariant(t, () => this.evaluateLogicalExpression(e, t)), this.evaluateLogicalExpression = (e, t) => {
			let n = [], r = !this.isInvariant(t), i = t;
			for (; i.type === "logicalExpression" && (i === t || !r || !this.isInvariant(i));) n.push({
				operator: i.operator,
				right: i.right
			}), i = i.left;
			this.tick(n.length);
			let a = this.handleFilterExpressionContent(e, i);
			for (let t = n.length - 1; t >= 0; t--) (n[t].operator === "and" ? a : !a) && (a = this.handleFilterExpressionContent(e, n[t].right));
			return a;
		}, this.handleFunctionCall = (e, t) => this.memoInvariant(t, () => this.evaluateFunctionCall(e, t)), this.evaluateFunctionCall = (e, t) => {
			let n = t.name === "count" || t.name === "value", r = t.args.map((t) => {
				let r = this.handleOperationContent(e, t);
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new ei(r.value) : new ei(E(r?.value) ? [r?.value] : []);
			}), i = ui[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
			return i ? i(r, this.tick, o ? t : void 0) : void 0;
		}, this.handleFilterExpressionContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "logicalExpression": return this.handleLogicalExpression(e, t);
				case "comparator": return this.handleComparator(e, t);
				case "groupExpression": return this.memoInvariant(t, () => this.handleFilterExpressionContent(e, t.value));
				case "notExpression": return this.memoInvariant(t, () => !this.handleFilterExpressionContent(e, t.value));
				case "functionCall": return !!this.handleFunctionCall(e, t);
				case "root": {
					let e = this.handleRootQuery(t, t.next);
					return e?.isIndefinite ? Array.isArray(e.value) && e.value.length > 0 : E(e);
				}
				case "current": {
					let n = this.handleSubscript(e, t.next);
					return n?.isIndefinite ? Array.isArray(n.value) && n.value.length > 0 : E(n);
				}
				case "value": return !!t.value;
			}
		}, this.handleBracketMemberContent = (e, t) => {
			switch (t.type) {
				case "identifier": return this.handleIdentifier(e, t);
				case "numericLiteral": return this.handleNumericLiteral(e, t);
				case "stringLiteral": return this.handleStringLiteral(e, t);
			}
		}, this.handleBracketExpressionContent = (e, t) => {
			let n = e.value;
			switch (t.type) {
				case "filterExpression": {
					let r = [];
					if (S(n)) this.forEachElement(n, (n, i) => {
						let a = {
							value: n,
							paths: I(e.paths, i)
						};
						this.handleFilterExpressionContent(a, t.value) && (this.retain(), r.push(a));
					});
					else if (C(n)) {
						let i = y(n);
						this.tick(i.length);
						for (let a of i) {
							if (!g(n, a)) continue;
							let i = {
								value: n[a],
								paths: this.formatStringLiteralPath(e.paths, a)
							};
							this.handleFilterExpressionContent(i, t.value) && (this.retain(), r.push(i));
						}
					}
					return r;
				}
				case "unions": return this.handleUnions(e, t);
				case "wildcard": return this.handleWildcard(e);
				case "slices": return this.handleSlices(e, t);
			}
		}, this.isIndefiniteSegment = (e) => {
			let t = e.value;
			return t.type === "bracketExpression" || t.type === "dotdot" || t.type === "dot" && t.value.type === "wildcard";
		}, this.selectMany = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketExpression": return this.handleBracketExpressionContent(e, n.value);
				case "dotdot": return this.handleDotdot(e, n);
				default: return this.handleWildcard(e);
			}
		}, this.selectOne = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketMember": return this.handleBracketMemberContent(e, n.value);
				case "dot":
					if (n.value.type === "identifier") return this.handleIdentifier(e, n.value);
					if (n.value.type === "numericLiteral") return this.handleDotNumericLiteral(e, n.value);
			}
		}, this.handleSubscript = (e, t) => {
			if (t === null) return e;
			let n = [], r = [{
				node: e,
				segment: t
			}], i = !1;
			for (; r.length > 0;) {
				let { node: e, segment: t } = r.pop(), a;
				if (this.isIndefiniteSegment(t)) i = !0, a = this.selectMany(e, t);
				else {
					this.tick();
					let n = this.selectOne(e, t);
					if (!E(n)) continue;
					a = [n];
				}
				let o = t.next;
				if (o === null) R(n, a);
				else for (let e = a.length - 1; e >= 0; e--) r.push({
					node: a[e],
					segment: o
				});
			}
			if (!i) return n[0];
			let a = [], o = [];
			for (let e of n) a.push(e.value), o.push(e.paths);
			return {
				value: a,
				paths: o,
				isIndefinite: !0
			};
		}, this.handleRoot = (e) => {
			try {
				return this.handleSubscript(this.rootPayload, e.next);
			} catch (e) {
				throw x(e) ? new f("Query is nested too deeply") : te(e) ? new f("Query result is too large") : e;
			}
		}, this.rootPayload = {
			value: e,
			paths: "$"
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? no, this.retainedLimit = this.adaptiveLimit ? io : 1e400;
	}
}, uo = (e, t, n) => {
	let r = function(e) {
		let t;
		try {
			t = ae(e);
		} catch (e) {
			if (x(e)) throw new d(1, 1, "Expression is nested too deeply");
			if (e instanceof RangeError) throw new d(1, 1, "Expression is too large to parse");
			if (e && typeof e == "object" && "location" in e && "message" in e) {
				let t = e;
				throw new d(t.location.start.line, t.location.start.column, t.message);
			}
			throw e;
		}
		return function(e) {
			let t = [{
				node: e,
				context: "nodes"
			}], n = (e) => {
				for (let n = e.next; n; n = n.next) {
					let e = n.value;
					if (e.type === "dotdot" && (e = e.value), e.type !== "bracketExpression") continue;
					let r = e.value, i = r.type === "unions" ? r.values : [r];
					for (let e of i) e.type === "filterExpression" && t.push({
						node: e.value,
						context: "test"
					});
				}
			};
			for (; t.length > 0;) {
				let { node: e, context: r } = t.pop();
				if (typeof e != "object" || !e) continue;
				let i = e;
				if (ce(i)) r === "value" && !le(i) && D("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
				else switch (r === "nodes" && D(`Expected a query, found ${String(i.type)}`), i.type) {
					case "logicalExpression":
					case "notExpression":
					case "groupExpression":
						i.type === "logicalExpression" ? t.push({
							node: i.left,
							context: "test"
						}, {
							node: i.right,
							context: "test"
						}) : t.push({
							node: i.value,
							context: "test"
						});
						break;
					case "comparator": {
						let e = oe.has(i.operator) ? "value" : "any";
						t.push({
							node: i.left,
							context: e
						}), i.operator !== "reg" && t.push({
							node: i.right,
							context: e
						});
						break;
					}
					case "functionCall": {
						let e = i.name, n = se[e], a = i.args;
						a.length !== n.args.length && D(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && D(`The result of ${e}() must be compared`), r === "value" && n.logical && D(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
							node: e,
							context: n.args[r]
						}));
						break;
					}
					case "operation":
						t.push({
							node: i.left,
							context: "value"
						}, {
							node: i.right,
							context: "value"
						});
						break;
					case "groupOperation":
						t.push({
							node: i.value,
							context: r === "any" ? "any" : "value"
						});
						break;
					case "value": r === "test" && D("A literal must be compared");
				}
			}
		}(t), t;
	}(t), i = new lo(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? i === void 0 ? [] : [i.value] : i?.value;
}, es = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = uo(e, i, n);
		E(t) && r.push(t);
	}
	return r;
}, z = (e, t, n = {}) => {
	try {
		return S(t) ? es(e, t, n) : uo(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, 
// src/v5/applyStaticInstruction.js
ts = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, ns = (e, t, n = !1) => {
	let r = M[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = z(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, ts[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, rs = (e, t) => {
	if (!((e) => typeof e == "object" && !!e && !Array.isArray(e))(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = H(t, i);
	return n;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/forChildren/index.js
is = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => H(t, e));
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/commonReplace.js
as = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/guard/index.js
os = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/meta.js
B = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/index.js
V = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: B,
		applyTemplate: e
	});
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/index.js
H = (e, t, n) => {
	n && console.log("localElement, localTemplate : ", e, t), os(e, t, n);
	let r = structuredClone(t);
	return typeof r == "string" ? as(r, e) : (typeof r != "object" || !r || ("textContent" in r && (r.textContent = ((e, t, n) => as(e, t, n))(r?.textContent, e, n)), "attributes" in r && (r.attributes = rs(r?.attributes, e)), "children" in r && (r.children = is(r?.children, e))), r);
};
V(H);
// node_modules/json-transformer-funcs-one-dimension/src/v11/guard/index.js
var U = (e, t, n) => {
	if (n && (console.log("inSource : ", e), console.log("inTemplate : ", t)), !Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	if (!t || typeof t != "object" && typeof t != "string" && Array.isArray(inElement)) throw TypeError("inTemplate must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/meta.js
ss = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.10.1"
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/index.js
W = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: ss,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/index.js
G = (e, t, n) => {
	let r = t;
	return U(e, r, n), e.map((e) => H(e, r, n));
};
W((e, t) => (U(e, t), e.map((e) => H(e, e[t]))), G);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var K = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = H(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? G(a, r) : [], i;
}), cs = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => K({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), ls = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return K({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, 
// src/v5/buildResult.js
us = {
	applyTemplate: (e, t) => H(t, M[e.templateKey]),
	fromCollection: (e, t) => G(t, M[e.templateKey]),
	rowOnColumn: (e, t) => cs({
		columns: t.columns,
		data: t.rows,
		columnSpec: M[e.templateKey?.columnKey],
		rowSpec: M[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => ls({
		columns: t.columns,
		data: t.rows,
		columnSpec: M[e.templateKey?.columnKey],
		rowSpec: M[e.templateKey?.rowKey]
	})
}, q = (e, t) => {
	let n = us[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// src/v5/readSource.js
J = {
	applyTemplate: (e, t) => z(t, e.sourcePath),
	fromCollection: (e, t) => z(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: z(t, e.sourcePath?.columns),
		rows: z(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: z(t, e.sourcePath?.columns),
		rows: z(t, e.sourcePath?.rows)
	})
}, ds = (e, t) => {
	let n = J[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// src/v5/writeResult.js
ec = (e, t, n) => {
	let r = z(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0] ?? (Array.isArray(t.base) ? t.base : null);
	r && (e.func === "applyTemplate" ? r.push(n) : r.push(...n));
}, 
// src/v5/registerGlobal/meta.js
tc = {
	name: "json-renderers-run-instructions-steps-single",
	version: "1.5.1"
}, 
// src/v5/registerGlobal/index.js
Y = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps.single = {
		meta: tc,
		runInstructions: e
	});
}, 
// src/v5/index.js
nc = (e, t, n = !1) => {
	if (n && console.log("start : ", e, t), e.skipIf && z(t.base, e.skipIf, { returnArray: !0 }).length > 0) return t;
	if (e.func === null) return ns(e, t, n);
	let r = ds(e, t);
	n && console.log("source : ", r);
	let i = q(e, r);
	return n && console.log("result : ", i), ec(e, t, i), n && console.log("state : ", t), t;
};
Y(nc);
export { nc as default };
