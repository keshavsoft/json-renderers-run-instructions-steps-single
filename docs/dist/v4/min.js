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
	}
}, t = {
	name: "declarative-spec",
	version: "1.8.1"
}, n = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: t,
		data: e
	});
}, r = e;
n(e);
// node_modules/jsonpathly/dist/index.mjs
var i = Object.defineProperty, a = Object.getOwnPropertySymbols, o = Object.prototype.hasOwnProperty, s = Object.prototype.propertyIsEnumerable, c = Math.pow, l = (e, t, n) => t in e ? i(e, t, {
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
	if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) throw TypeError("Invalid array length");
	return t;
}, x = (e) => e instanceof RangeError && /call stack/i.test(e.message), S = (e) => Array.isArray(e), te = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), C = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, w = (e) => typeof e == "number", T = (e) => typeof e == "string", ne = (e) => e === void 0, E = (e) => e !== void 0;
function re(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function ie(e) {
	return e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
}
function ae(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var oe = class extends SyntaxError {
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
		function l(e) {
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
		}
		function u(e) {
			return e ? "\"" + a(e) + "\"" : "end of input";
		}
		return "Expected " + l(e) + " but " + u(t) + " found.";
	}
};
function se(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: zr }, a = zr, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", h = "size", g = "empty", _ = "true", ee = "false", v = "null", y = /^[,\]]/, b = /^[+\-]/, x = /^[*\/]/, S = /^[a-zA-Z_]/, te = /^[\x80-\uFFFF_]/, C = /^[a-zA-Z0-9_]/, w = /^[0-9@$\-]/, T = /^[^\/\\]/, ne = /^[gimsuy]/, E = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, se = /^[\uD800-\uDBFF]/, ce = /^[\uDC00-\uDFFF]/, D = /^[0-9]/, O = /^[1-9]/, le = /^[eE]/, ue = /^["\\]/, de = /^['\\]/, fe = /^[ -\uD7FF\uE000-\uFFFF]/, pe = /^[dD]/, me = /^[89abAB]/, he = /^[c-fC-F]/, ge = /^[0-9a-fA-F]/, _e = /^[ \t\n\r]/, ve = q([",", "]"], !1, !1, !1), ye = K("length", !1), be = K("count", !1), xe = K("match", !1), Se = K("search", !1), Ce = K("value", !1), we = q(["+", "-"], !1, !1, !1), k = q(["*", "/"], !1, !1, !1), Te = Pr("string"), Ee = q([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), De = q([["", "￿"], "_"], !1, !1, !1), Oe = q([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), A = K("-", !1), ke = q([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), Ae = K("$", !1), je = K("@", !1), Me = K("..", !1), Ne = K(".", !1), Pe = K("*", !1), Fe = K("&&", !1), Ie = K("||", !1), Le = K("!", !1), Re = K("==", !1), ze = K("!=", !1), Be = K(">=", !1), Ve = K(">", !1), He = K("<=", !1), Ue = K("<", !1), We = K("=~", !1), Ge = K("in", !1), Ke = K("nin", !1), qe = K("subsetof", !1), Je = K("anyof", !1), Ye = K("noneof", !1), Xe = K("sizeof", !1), Ze = K("size", !1), Qe = K("empty", !1), $e = K("true", !1), et = K("false", !1), tt = K("null", !1), j = K("{", !1), nt = K("}", !1), rt = K("[", !1), it = K("]", !1), at = K(":", !1), ot = K(",", !1), st = K("(", !1), ct = K(")", !1), lt = K("?", !1), ut = Pr("regex"), dt = K("/", !1), ft = q(["/", "\\"], !0, !1, !1), M = K("\\", !1), pt = Mr(), mt = q([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), ht = q([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), gt = q([["\ud800", "\udbff"]], !1, !1, !1), _t = q([["\udc00", "\udfff"]], !1, !1, !1), N = q([["0", "9"]], !1, !1, !1), vt = Pr("number"), yt = K("0", !1), bt = q([["1", "9"]], !1, !1, !1), xt = Pr("integer"), St = q(["e", "E"], !1, !1, !1), Ct = K("\"", !1), P = K("'", !1), F = q(["\"", "\\"], !1, !1, !1), I = q(["'", "\\"], !1, !1, !1), wt = q([[" ", "퟿"], ["", "￿"]], !1, !1, !1), L = K("b", !1), Tt = K("f", !1), Et = K("n", !1), Dt = K("r", !1), Ot = K("t", !1), kt = K("u", !1), At = q(["d", "D"], !1, !1, !1), jt = q([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), Mt = K("\\u", !1), Nt = q([["c", "f"], ["C", "F"]], !1, !1, !1), Pt = q([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), R = q([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function Ft(e) {
		return {
			type: "root",
			next: re(e)
		};
	}
	function It(e) {
		return e.map((e) => e[1]);
	}
	function Lt(e) {
		return {
			type: "dot",
			value: e
		};
	}
	function Rt(e) {
		return e;
	}
	function zt(e) {
		return {
			type: "dotdot",
			value: e
		};
	}
	function Bt() {
		return { type: "wildcard" };
	}
	function Vt(e) {
		return {
			type: "identifier",
			value: e
		};
	}
	function Ht() {
		return { type: "wildcard" };
	}
	function Ut(e) {
		return {
			type: "identifier",
			value: e
		};
	}
	function Wt(e) {
		return e;
	}
	function z(e) {
		return e;
	}
	function Gt(e, t) {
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
	}
	function Kt(e) {
		return {
			type: "filterExpression",
			value: e
		};
	}
	function qt(e) {
		return {
			type: "filterExpression",
			value: e
		};
	}
	function Jt(e, t) {
		return ae(e, t, (e, t) => ({
			type: "logicalExpression",
			operator: "or",
			left: e,
			right: t[3]
		}));
	}
	function Yt(e, t) {
		return ae(e, t, (e, t) => ({
			type: "logicalExpression",
			operator: "and",
			left: e,
			right: t[3]
		}));
	}
	function Xt(e) {
		return {
			type: "notExpression",
			value: e
		};
	}
	function Zt(e) {
		return {
			type: "notExpression",
			value: e
		};
	}
	function Qt(e, t) {
		return t !== null || ie(e);
	}
	function $t(e, t) {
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
	}
	function en(e, t) {
		return {
			operator: e,
			right: t
		};
	}
	function tn(e) {
		return {
			operator: "reg",
			right: e
		};
	}
	function nn() {
		return { operator: "empty" };
	}
	function rn() {
		return "eq";
	}
	function an() {
		return "ne";
	}
	function on() {
		return "le";
	}
	function sn() {
		return "lt";
	}
	function cn() {
		return "ge";
	}
	function ln() {
		return "gt";
	}
	function un() {
		return "in";
	}
	function dn() {
		return "nin";
	}
	function fn() {
		return "subsetof";
	}
	function pn() {
		return "anyof";
	}
	function mn() {
		return "noneof";
	}
	function hn() {
		return "sizeof";
	}
	function gn() {
		return "size";
	}
	function _n(e) {
		return {
			type: "groupExpression",
			value: e
		};
	}
	function vn() {
		return {
			type: "value",
			value: !0,
			subtype: "boolean"
		};
	}
	function yn() {
		return {
			type: "value",
			value: !1,
			subtype: "boolean"
		};
	}
	function bn() {
		return {
			type: "value",
			value: null,
			subtype: "null"
		};
	}
	function xn(e, t) {
		return {
			type: "functionCall",
			name: e,
			args: t || []
		};
	}
	function Sn() {
		return "length";
	}
	function Cn() {
		return "count";
	}
	function wn() {
		return "match";
	}
	function Tn() {
		return "search";
	}
	function En() {
		return "value";
	}
	function Dn(e, t) {
		return [e, ...t.map((e) => e[3])];
	}
	function On(e, t) {
		return t.length === 0 ? e : ae(e, t, (e, t) => ({
			type: "operation",
			operator: t[1] === "+" ? "plus" : "minus",
			left: e,
			right: t[3]
		}));
	}
	function kn(e, t) {
		return t.length === 0 ? e : ae(e, t, (e, t) => ({
			type: "operation",
			operator: t[1] === "*" ? "multi" : "div",
			left: e,
			right: t[3]
		}));
	}
	function An(e) {
		return {
			type: "groupOperation",
			value: e
		};
	}
	function jn(e) {
		return {
			type: "root",
			next: re(e)
		};
	}
	function Mn(e) {
		return {
			type: "current",
			next: re(e)
		};
	}
	function Nn(e, t, n) {
		return {
			type: "slices",
			start: e === null ? null : e[0],
			end: t === null ? null : t[0],
			step: n ? n[2] === null ? null : n[2] : null
		};
	}
	function Pn() {
		return { type: "wildcard" };
	}
	function Fn(e) {
		return {
			type: "numericLiteral",
			value: e
		};
	}
	function In(e) {
		return {
			type: "stringLiteral",
			value: _a(e)
		};
	}
	function Ln(e) {
		return {
			type: "identifier",
			value: e
		};
	}
	function Rn(e, t) {
		return {
			type: "value",
			subtype: "regex",
			value: e,
			opts: t || ""
		};
	}
	function zn(e) {
		return {
			type: "value",
			subtype: "string",
			value: e
		};
	}
	function Bn(e) {
		return {
			type: "value",
			subtype: "number",
			value: e
		};
	}
	function Vn() {
		return {
			type: "value",
			value: !0,
			subtype: "boolean"
		};
	}
	function Hn() {
		return {
			type: "value",
			value: !1,
			subtype: "boolean"
		};
	}
	function Un() {
		return {
			type: "value",
			value: null,
			subtype: "null"
		};
	}
	function Wn(e) {
		return e;
	}
	function Gn(e) {
		for (let [t] of e || []) _a(t);
		return {
			type: "value",
			subtype: "object",
			value: Object.fromEntries(e || [])
		};
	}
	function Kn(e, t) {
		return [e, ...t.map((e) => e[3])];
	}
	function qn(e, t) {
		return [e, t.value];
	}
	function Jn(e) {
		return {
			type: "value",
			subtype: "array",
			value: e || []
		};
	}
	function Yn(e, t) {
		return [e.value, ...t.map((e) => e[3].value)];
	}
	function Xn(e) {
		return _a(e);
	}
	function Zn(e) {
		return _a(e);
	}
	function Qn() {
		return "true";
	}
	function $n() {
		return "false";
	}
	function er() {
		return "null";
	}
	function tr(e) {
		return _a(e);
	}
	function nr() {
		return "true";
	}
	function rr() {
		return "false";
	}
	function ir() {
		return "null";
	}
	function ar(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function or(e) {
		return e.join("");
	}
	function sr(e, t) {
		let n = parseFloat(kr());
		return !e && !t && (n < -9007199254740991 || n > 9007199254740991) && Ar("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
	}
	function cr() {
		let e = parseInt(kr(), 10);
		return (e < -9007199254740991 || e > 9007199254740991) && Ar("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
	}
	function lr(e) {
		return e.join("");
	}
	function ur(e) {
		return e.join("");
	}
	function dr(e) {
		return e;
	}
	function fr() {
		return "\"";
	}
	function pr(e) {
		return e;
	}
	function mr(e) {
		return e;
	}
	function hr() {
		return "'";
	}
	function gr(e) {
		return e;
	}
	function _r() {
		return "\\";
	}
	function vr() {
		return "/";
	}
	function yr() {
		return "\b";
	}
	function br() {
		return "\f";
	}
	function xr() {
		return "\n";
	}
	function Sr() {
		return "\r";
	}
	function Cr() {
		return "	";
	}
	function wr(e, t) {
		return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
	}
	function Tr(e) {
		let t = parseInt(e, 16);
		return t >= 55296 && t <= 57343;
	}
	function Er(e) {
		return String.fromCharCode(parseInt(e, 16));
	}
	let B = t.peg$currPos | 0, V = B, H = [{
		line: 1,
		column: 1
	}], U = B, Dr = t.peg$maxFailExpected || [], W = t.peg$silentFails | 0, Or = /* @__PURE__ */ new Map(), G;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function kr() {
		return e.substring(V, B);
	}
	function Ar(e, t) {
		throw t = t === void 0 ? Ir(V, B) : t, Lr(e, t);
	}
	function jr(t = B) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function K(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function q(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function Mr() {
		return { type: "any" };
	}
	function Nr() {
		return { type: "end" };
	}
	function Pr(e) {
		return {
			type: "other",
			description: e
		};
	}
	function Fr(t) {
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
	function Ir(e, t, n) {
		let i = Fr(e), a = Fr(t), o = {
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
	function J(e) {
		B < U || (B > U && (U = B, Dr = []), Dr.push(e));
	}
	function Lr(e, t) {
		return new oe(e, null, null, t);
	}
	function Rr(e, t, n) {
		return new oe(oe.buildMessage(e, t), e, t, n);
	}
	function zr() {
		let e, t, r, i;
		return e = B, t = Ci(), t === n ? (B = e, e = n) : (r = Br(), i = ga(), i === n ? (B = e, e = n) : (V = e, e = Ft(r))), e;
	}
	function Br() {
		let e, t, r, i, a;
		for (e = B, t = [], r = B, i = $(), a = Vr(), a === n ? (B = r, r = n) : (i = [i, a], r = i); r !== n;) t.push(r), r = B, i = $(), a = Vr(), a === n ? (B = r, r = n) : (i = [i, a], r = i);
		return V = e, t = It(t), e = t, e;
	}
	function Vr() {
		let e;
		return e = Ur(), e === n && (e = Hr()), e;
	}
	function Hr() {
		let e, t, r;
		return e = B, t = Ei(), t === n ? (B = e, e = n) : (r = Wr(), r === n ? (B = e, e = n) : (V = e, e = Lt(r))), e === n && (e = B, t = Kr(), t !== n && (V = e, t = Rt(t)), e = t), e;
	}
	function Ur() {
		let e, t, r;
		return e = B, t = Ti(), t === n ? (B = e, e = n) : (r = Gr(), r === n ? (B = e, e = n) : (V = e, e = zt(r))), e;
	}
	function Wr() {
		let e, t;
		return e = B, t = Di(), t !== n && (V = e, t = Bt()), e = t, e === n && (e = B, t = Si(), t !== n && (V = e, t = Vt(t)), e = t), e;
	}
	function Gr() {
		let e, t;
		return e = B, t = Di(), t !== n && (V = e, t = Ht()), e = t, e === n && (e = B, t = Si(), t !== n && (V = e, t = Ut(t)), e = t, e === n && (e = B, t = Kr(), t !== n && (V = e, t = Wt(t)), e = t)), e;
	}
	function Kr() {
		let e, t, r, i;
		return e = B, t = Zi(), t === n ? (B = e, e = n) : ($(), r = qr(), r === n ? (B = e, e = n) : ($(), i = Qi(), i === n ? (B = e, e = n) : (V = e, e = z(r)))), e;
	}
	function qr() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = di(), t !== n) {
			for (r = [], i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = di(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = di(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Gt(t, r);
		} else B = e, e = n;
		return e;
	}
	function Jr() {
		let t, r, i, a, o, s, c, l, u;
		return t = B, r = ta(), r === n ? (B = t, t = n) : ($(), i = ea(), i === n ? (B = t, t = n) : ($(), a = Yr(), a === n ? (B = t, t = n) : ($(), o = X(), o === n ? (B = t, t = n) : (s = B, W++, c = B, l = $(), u = e.charAt(B), y.test(u) ? B++ : (u = n, W === 0 && J(ve)), u === n ? (B = c, c = n) : (l = [l, u], c = l), W--, c === n ? s = n : (B = s, s = void 0), s === n ? (B = t, t = n) : (V = t, t = Kt(a)))))), t === n && (t = B, r = ta(), r === n ? (B = t, t = n) : ($(), i = Yr(), i === n ? (B = t, t = n) : (V = t, t = qt(i)))), t;
	}
	function Yr() {
		let e, t, r, i, a, o, s, c, l = B * 91 + 10, u = Or.get(l);
		if (u) return B = u.nextPos, u.result;
		if (e = B, t = Xr(), t !== n) {
			for (r = [], i = B, a = $(), o = ki(), o === n ? (B = i, i = n) : (s = $(), c = Xr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = ki(), o === n ? (B = i, i = n) : (s = $(), c = Xr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Jt(t, r);
		} else B = e, e = n;
		return Or.set(l, {
			nextPos: B,
			result: e
		}), e;
	}
	function Xr() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = Zr(), t !== n) {
			for (r = [], i = B, a = $(), o = Oi(), o === n ? (B = i, i = n) : (s = $(), c = Zr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Oi(), o === n ? (B = i, i = n) : (s = $(), c = Zr(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Yt(t, r);
		} else B = e, e = n;
		return e;
	}
	function Zr() {
		let e, t, r, i, a;
		return e = B, t = Ai(), t === n ? (B = e, e = n) : ($(), r = ea(), r === n ? (B = e, e = n) : ($(), i = Yr(), i === n ? (B = e, e = n) : ($(), a = X(), a === n ? (B = e, e = n) : (V = e, e = Xt(i))))), e === n && (e = B, t = Ai(), t === n ? (B = e, e = n) : ($(), r = ti(), r === n ? (B = e, e = n) : (V = e, e = Zt(r))), e === n && (e = Qr())), e;
	}
	function Qr() {
		let e, t, r, i, a;
		return e = B, t = oi(), t === n ? (B = e, e = n) : (r = B, i = $(), a = $r(), a === n ? (B = r, r = n) : (i = [i, a], r = i), r === n && (r = null), V = B, i = Qt(t, r), i = i ? void 0 : n, i === n ? (B = e, e = n) : (V = e, e = $t(t, r))), e === n && (e = ti()), e;
	}
	function $r() {
		let e, t, r;
		return e = B, t = ei(), t === n ? (B = e, e = n) : ($(), r = oi(), r === n ? (B = e, e = n) : (V = e, e = en(t, r))), e === n && (e = B, t = Li(), t === n ? (B = e, e = n) : ($(), r = fi(), r === n ? (B = e, e = n) : (V = e, e = tn(r))), e === n && (e = B, t = Gi(), t !== n && (V = e, t = nn()), e = t)), e;
	}
	function ei() {
		let e, t;
		return e = B, t = ji(), t !== n && (V = e, t = rn()), e = t, e === n && (e = B, t = Mi(), t !== n && (V = e, t = an()), e = t, e === n && (e = B, t = Fi(), t !== n && (V = e, t = on()), e = t, e === n && (e = B, t = Ii(), t !== n && (V = e, t = sn()), e = t, e === n && (e = B, t = Ni(), t !== n && (V = e, t = cn()), e = t, e === n && (e = B, t = Pi(), t !== n && (V = e, t = ln()), e = t, e === n && (e = B, t = Ri(), t !== n && (V = e, t = un()), e = t, e === n && (e = B, t = zi(), t !== n && (V = e, t = dn()), e = t, e === n && (e = B, t = Bi(), t !== n && (V = e, t = fn()), e = t, e === n && (e = B, t = Vi(), t !== n && (V = e, t = pn()), e = t, e === n && (e = B, t = Hi(), t !== n && (V = e, t = mn()), e = t, e === n && (e = B, t = Ui(), t !== n && (V = e, t = hn()), e = t, e === n && (e = B, t = Wi(), t !== n && (V = e, t = gn()), e = t)))))))))))), e;
	}
	function ti() {
		let e, t, r, i;
		return e = B, t = ea(), t === n ? (B = e, e = n) : ($(), r = Yr(), r === n ? (B = e, e = n) : ($(), i = X(), i === n ? (B = e, e = n) : (V = e, e = _n(r)))), e === n && (e = ni(), e === n && (e = li(), e === n && (e = B, t = Ki(), t !== n && (V = e, t = vn()), e = t, e === n && (e = B, t = qi(), t !== n && (V = e, t = yn()), e = t, e === n && (e = B, t = Ji(), t !== n && (V = e, t = bn()), e = t))))), e;
	}
	function ni() {
		let e, t, r, i, a;
		return e = B, t = ri(), t === n ? (B = e, e = n) : (r = ea(), r === n ? (B = e, e = n) : ($(), i = ii(), i === n && (i = null), $(), a = X(), a === n ? (B = e, e = n) : (V = e, e = xn(t, i)))), e;
	}
	function ri() {
		let t, r;
		return t = B, e.substr(B, 6) === o ? (r = o, B += 6) : (r = n, W === 0 && J(ye)), r !== n && (V = t, r = Sn()), t = r, t === n && (t = B, e.substr(B, 5) === s ? (r = s, B += 5) : (r = n, W === 0 && J(be)), r !== n && (V = t, r = Cn()), t = r, t === n && (t = B, e.substr(B, 5) === c ? (r = c, B += 5) : (r = n, W === 0 && J(xe)), r !== n && (V = t, r = wn()), t = r, t === n && (t = B, e.substr(B, 6) === l ? (r = l, B += 6) : (r = n, W === 0 && J(Se)), r !== n && (V = t, r = Tn()), t = r, t === n && (t = B, e.substr(B, 5) === u ? (r = u, B += 5) : (r = n, W === 0 && J(Ce)), r !== n && (V = t, r = En()), t = r)))), t;
	}
	function ii() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = ai(), t !== n) {
			for (r = [], i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = ai(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = ai(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Dn(t, r);
		} else B = e, e = n;
		return e;
	}
	function ai() {
		let e;
		return e = oi(), e === n && (e = mi()), e;
	}
	function oi() {
		let t, r, i, a, o, s, c, l, u = B * 91 + 21, d = Or.get(u);
		if (d) return B = d.nextPos, d.result;
		if (t = B, r = si(), r !== n) {
			for (i = [], a = B, o = $(), s = e.charAt(B), b.test(s) ? B++ : (s = n, W === 0 && J(we)), s === n ? (B = a, a = n) : (c = $(), l = si(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o)); a !== n;) i.push(a), a = B, o = $(), s = e.charAt(B), b.test(s) ? B++ : (s = n, W === 0 && J(we)), s === n ? (B = a, a = n) : (c = $(), l = si(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o));
			V = t, t = On(r, i);
		} else B = t, t = n;
		return Or.set(u, {
			nextPos: B,
			result: t
		}), t;
	}
	function si() {
		let t, r, i, a, o, s, c, l;
		if (t = B, r = ci(), r !== n) {
			for (i = [], a = B, o = $(), s = e.charAt(B), x.test(s) ? B++ : (s = n, W === 0 && J(k)), s === n ? (B = a, a = n) : (c = $(), l = ci(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o)); a !== n;) i.push(a), a = B, o = $(), s = e.charAt(B), x.test(s) ? B++ : (s = n, W === 0 && J(k)), s === n ? (B = a, a = n) : (c = $(), l = ci(), l === n ? (B = a, a = n) : (o = [
				o,
				s,
				c,
				l
			], a = o));
			V = t, t = kn(r, i);
		} else B = t, t = n;
		return t;
	}
	function ci() {
		let e, t, r, i;
		return e = B, t = ea(), t === n ? (B = e, e = n) : ($(), r = oi(), r === n ? (B = e, e = n) : ($(), i = X(), i === n ? (B = e, e = n) : (V = e, e = An(r)))), e === n && (e = ni(), e === n && (e = pi(), e === n && (e = li()))), e;
	}
	function li() {
		let e, t, r;
		return e = B, t = Ci(), t === n ? (B = e, e = n) : (r = Br(), r === n ? (B = e, e = n) : (V = e, e = jn(r))), e === n && (e = B, t = wi(), t === n ? (B = e, e = n) : (r = Br(), r === n ? (B = e, e = n) : (V = e, e = Mn(r)))), e;
	}
	function ui() {
		let e, t, r, i, a, o, s, c, l;
		return e = B, t = B, r = la(), r === n ? (B = t, t = n) : (i = $(), r = [r, i], t = r), t === n && (t = null), r = $i(), r === n ? (B = e, e = n) : (i = $(), a = B, o = la(), o === n ? (B = a, a = n) : (s = $(), o = [o, s], a = o), a === n && (a = null), o = B, s = $i(), s === n ? (B = o, o = n) : (c = $(), l = la(), l === n && (l = null), s = [
			s,
			c,
			l
		], o = s), o === n && (o = null), V = e, e = Nn(t, a, o)), e;
	}
	function di() {
		let e, t;
		return e = Jr(), e === n && (e = ui(), e === n && (e = B, t = Di(), t !== n && (V = e, t = Pn()), e = t, e === n && (e = B, t = la(), t !== n && (V = e, t = Fn(t)), e = t, e === n && (e = B, t = da(), t !== n && (V = e, t = In(t)), e = t, e === n && (e = B, t = bi(), t !== n && (V = e, t = Ln(t)), e = t))))), e;
	}
	function fi() {
		let e, t, r;
		return e = B, t = na(), t === n ? (B = e, e = n) : (r = ra(), V = e, e = Rn(t, r)), e;
	}
	function pi() {
		let e, t;
		return e = B, t = mi(), t !== n && (V = e, t = zn(t)), e = t, e === n && (e = B, t = sa(), t !== n && (V = e, t = Bn(t)), e = t, e === n && (e = hi(), e === n && (e = vi(), e === n && (e = B, t = Ki(), t !== n && (V = e, t = Vn()), e = t, e === n && (e = B, t = qi(), t !== n && (V = e, t = Hn()), e = t, e === n && (e = B, t = Ji(), t !== n && (V = e, t = Un()), e = t)))))), e;
	}
	function mi() {
		let e, t;
		return W++, e = B, t = da(), t !== n && (V = e, t = Wn(t)), e = t, W--, e === n && (t = n, W === 0 && J(Te)), e;
	}
	function hi() {
		let e, t, r, i;
		return e = B, t = Yi(), t === n ? (B = e, e = n) : ($(), r = gi(), r === n && (r = null), $(), i = Xi(), i === n ? (B = e, e = n) : (V = e, e = Gn(r))), e;
	}
	function gi() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = _i(), t !== n) {
			for (r = [], i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = _i(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = _i(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Kn(t, r);
		} else B = e, e = n;
		return e;
	}
	function _i() {
		let e, t, r, i;
		return e = B, t = da(), t === n ? (B = e, e = n) : ($(), r = $i(), r === n ? (B = e, e = n) : ($(), i = pi(), i === n ? (B = e, e = n) : (V = e, e = qn(t, i)))), e;
	}
	function vi() {
		let e, t, r, i;
		return e = B, t = Zi(), t === n ? (B = e, e = n) : ($(), r = yi(), r === n && (r = null), $(), i = Qi(), i === n ? (B = e, e = n) : (V = e, e = Jn(r))), e;
	}
	function yi() {
		let e, t, r, i, a, o, s, c;
		if (e = B, t = pi(), t !== n) {
			for (r = [], i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = pi(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a)); i !== n;) r.push(i), i = B, a = $(), o = Y(), o === n ? (B = i, i = n) : (s = $(), c = pi(), c === n ? (B = i, i = n) : (a = [
				a,
				o,
				s,
				c
			], i = a));
			V = e, e = Yn(t, r);
		} else B = e, e = n;
		return e;
	}
	function bi() {
		let t, r, i, a, o, s;
		if (t = B, r = B, i = B, a = e.charAt(B), S.test(a) ? B++ : (a = n, W === 0 && J(Ee)), a !== n) {
			for (o = [], s = xi(); s !== n;) o.push(s), s = xi();
			a = [a, o], i = a;
		} else B = i, i = n;
		if (r = i === n ? i : e.substring(r, B), r !== n && (V = t, r = Xn(r)), t = r, t === n) {
			if (t = B, r = B, i = [], a = e.charAt(B), te.test(a) ? B++ : (a = n, W === 0 && J(De)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(B), te.test(a) ? B++ : (a = n, W === 0 && J(De));
			else i = n;
			r = i === n ? i : e.substring(r, B), r !== n && (V = t, r = Zn(r)), t = r, t === n && (t = B, r = Ki(), r !== n && (V = t, r = Qn()), t = r, t === n && (t = B, r = qi(), r !== n && (V = t, r = $n()), t = r, t === n && (t = B, r = Ji(), r !== n && (V = t, r = er()), t = r)));
		}
		return t;
	}
	function xi() {
		let t, r, i, a;
		return t = e.charAt(B), C.test(t) ? B++ : (t = n, W === 0 && J(Oe)), t === n && (t = B, e.charCodeAt(B) === 45 ? (r = "-", B++) : (r = n, W === 0 && J(A)), r === n ? (B = t, t = n) : (i = B, W++, a = e.charAt(B), w.test(a) ? B++ : (a = n, W === 0 && J(ke)), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r))), t;
	}
	function Si() {
		let e, t;
		return e = B, t = ia(), t !== n && (V = e, t = tr(t)), e = t, e === n && (e = B, t = Ki(), t !== n && (V = e, t = nr()), e = t, e === n && (e = B, t = qi(), t !== n && (V = e, t = rr()), e = t, e === n && (e = B, t = Ji(), t !== n && (V = e, t = ir()), e = t))), e;
	}
	function Ci() {
		let t;
		return e.charCodeAt(B) === 36 ? (t = "$", B++) : (t = n, W === 0 && J(Ae)), t;
	}
	function wi() {
		let t;
		return e.charCodeAt(B) === 64 ? (t = "@", B++) : (t = n, W === 0 && J(je)), t;
	}
	function Ti() {
		let t;
		return e.substr(B, 2) === ".." ? (t = "..", B += 2) : (t = n, W === 0 && J(Me)), t;
	}
	function Ei() {
		let t;
		return e.charCodeAt(B) === 46 ? (t = ".", B++) : (t = n, W === 0 && J(Ne)), t;
	}
	function Di() {
		let t;
		return e.charCodeAt(B) === 42 ? (t = "*", B++) : (t = n, W === 0 && J(Pe)), t;
	}
	function Oi() {
		let t;
		return e.substr(B, 2) === "&&" ? (t = "&&", B += 2) : (t = n, W === 0 && J(Fe)), t;
	}
	function ki() {
		let t;
		return e.substr(B, 2) === "||" ? (t = "||", B += 2) : (t = n, W === 0 && J(Ie)), t;
	}
	function Ai() {
		let t;
		return e.charCodeAt(B) === 33 ? (t = "!", B++) : (t = n, W === 0 && J(Le)), t;
	}
	function ji() {
		let t;
		return e.substr(B, 2) === "==" ? (t = "==", B += 2) : (t = n, W === 0 && J(Re)), t;
	}
	function Mi() {
		let t;
		return e.substr(B, 2) === "!=" ? (t = "!=", B += 2) : (t = n, W === 0 && J(ze)), t;
	}
	function Ni() {
		let t;
		return e.substr(B, 2) === ">=" ? (t = ">=", B += 2) : (t = n, W === 0 && J(Be)), t;
	}
	function Pi() {
		let t;
		return e.charCodeAt(B) === 62 ? (t = ">", B++) : (t = n, W === 0 && J(Ve)), t;
	}
	function Fi() {
		let t;
		return e.substr(B, 2) === "<=" ? (t = "<=", B += 2) : (t = n, W === 0 && J(He)), t;
	}
	function Ii() {
		let t;
		return e.charCodeAt(B) === 60 ? (t = "<", B++) : (t = n, W === 0 && J(Ue)), t;
	}
	function Li() {
		let t;
		return e.substr(B, 2) === "=~" ? (t = "=~", B += 2) : (t = n, W === 0 && J(We)), t;
	}
	function Ri() {
		let t, r, i, a;
		return t = B, e.substr(B, 2) === "in" ? (r = "in", B += 2) : (r = n, W === 0 && J(Ge)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function zi() {
		let t, r, i, a;
		return t = B, e.substr(B, 3) === "nin" ? (r = "nin", B += 3) : (r = n, W === 0 && J(Ke)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Bi() {
		let t, r, i, a;
		return t = B, e.substr(B, 8) === d ? (r = d, B += 8) : (r = n, W === 0 && J(qe)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Vi() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === f ? (r = f, B += 5) : (r = n, W === 0 && J(Je)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Hi() {
		let t, r, i, a;
		return t = B, e.substr(B, 6) === p ? (r = p, B += 6) : (r = n, W === 0 && J(Ye)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ui() {
		let t, r, i, a;
		return t = B, e.substr(B, 6) === m ? (r = m, B += 6) : (r = n, W === 0 && J(Xe)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Wi() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === h ? (r = h, B += 4) : (r = n, W === 0 && J(Ze)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Gi() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === g ? (r = g, B += 5) : (r = n, W === 0 && J(Qe)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ki() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === _ ? (r = _, B += 4) : (r = n, W === 0 && J($e)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function qi() {
		let t, r, i, a;
		return t = B, e.substr(B, 5) === ee ? (r = ee, B += 5) : (r = n, W === 0 && J(et)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Ji() {
		let t, r, i, a;
		return t = B, e.substr(B, 4) === v ? (r = v, B += 4) : (r = n, W === 0 && J(tt)), r === n ? (B = t, t = n) : (i = B, W++, a = Q(), W--, a === n ? i = void 0 : (B = i, i = n), i === n ? (B = t, t = n) : (r = [r, i], t = r)), t;
	}
	function Yi() {
		let t;
		return e.charCodeAt(B) === 123 ? (t = "{", B++) : (t = n, W === 0 && J(j)), t;
	}
	function Xi() {
		let t;
		return e.charCodeAt(B) === 125 ? (t = "}", B++) : (t = n, W === 0 && J(nt)), t;
	}
	function Zi() {
		let t;
		return e.charCodeAt(B) === 91 ? (t = "[", B++) : (t = n, W === 0 && J(rt)), t;
	}
	function Qi() {
		let t;
		return e.charCodeAt(B) === 93 ? (t = "]", B++) : (t = n, W === 0 && J(it)), t;
	}
	function $i() {
		let t;
		return e.charCodeAt(B) === 58 ? (t = ":", B++) : (t = n, W === 0 && J(at)), t;
	}
	function Y() {
		let t;
		return e.charCodeAt(B) === 44 ? (t = ",", B++) : (t = n, W === 0 && J(ot)), t;
	}
	function ea() {
		let t;
		return e.charCodeAt(B) === 40 ? (t = "(", B++) : (t = n, W === 0 && J(st)), t;
	}
	function X() {
		let t;
		return e.charCodeAt(B) === 41 ? (t = ")", B++) : (t = n, W === 0 && J(ct)), t;
	}
	function ta() {
		let t;
		return e.charCodeAt(B) === 63 ? (t = "?", B++) : (t = n, W === 0 && J(lt)), t;
	}
	function na() {
		let t, r, i, a, o, s;
		if (W++, t = B, e.charCodeAt(B) === 47 ? (r = "/", B++) : (r = n, W === 0 && J(dt)), r !== n) {
			for (i = [], a = e.charAt(B), T.test(a) ? B++ : (a = n, W === 0 && J(ft)), a === n && (a = B, e.charCodeAt(B) === 92 ? (o = "\\", B++) : (o = n, W === 0 && J(M)), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && J(pt)), s === n ? (B = a, a = n) : (o = [o, s], a = o))); a !== n;) i.push(a), a = e.charAt(B), T.test(a) ? B++ : (a = n, W === 0 && J(ft)), a === n && (a = B, e.charCodeAt(B) === 92 ? (o = "\\", B++) : (o = n, W === 0 && J(M)), o === n ? (B = a, a = n) : (e.length > B ? (s = e.charAt(B), B++) : (s = n, W === 0 && J(pt)), s === n ? (B = a, a = n) : (o = [o, s], a = o)));
			e.charCodeAt(B) === 47 ? (a = "/", B++) : (a = n, W === 0 && J(dt)), a === n ? (B = t, t = n) : (V = t, t = ar(i));
		} else B = t, t = n;
		return W--, t === n && (r = n, W === 0 && J(ut)), t;
	}
	function ra() {
		let t, r, i;
		for (t = B, r = [], i = e.charAt(B), ne.test(i) ? B++ : (i = n, W === 0 && J(mt)); i !== n;) r.push(i), i = e.charAt(B), ne.test(i) ? B++ : (i = n, W === 0 && J(mt));
		return V = t, r = or(r), t = r, t;
	}
	function ia() {
		let t, r, i, a, o;
		if (t = B, r = B, i = aa(), i !== n) {
			for (a = [], o = oa(); o !== n;) a.push(o), o = oa();
			i = [i, a], r = i;
		} else B = r, r = n;
		return t = r === n ? r : e.substring(t, B), t;
	}
	function aa() {
		let t, r, i;
		return t = e.charAt(B), E.test(t) ? B++ : (t = n, W === 0 && J(ht)), t === n && (t = B, r = e.charAt(B), se.test(r) ? B++ : (r = n, W === 0 && J(gt)), r === n ? (B = t, t = n) : (i = e.charAt(B), ce.test(i) ? B++ : (i = n, W === 0 && J(_t)), i === n ? (B = t, t = n) : (r = [r, i], t = r))), t;
	}
	function oa() {
		let t;
		return t = aa(), t === n && (t = e.charAt(B), D.test(t) ? B++ : (t = n, W === 0 && J(N))), t;
	}
	function sa() {
		let t, r, i, a, o, s, c;
		if (W++, t = B, e.charCodeAt(B) === 45 ? (r = "-", B++) : (r = n, W === 0 && J(A)), r === n && (r = null), i = ca(), i !== n) {
			if (a = B, e.charCodeAt(B) === 46 ? (o = ".", B++) : (o = n, W === 0 && J(Ne)), o !== n) {
				if (s = [], c = e.charAt(B), D.test(c) ? B++ : (c = n, W === 0 && J(N)), c !== n) for (; c !== n;) s.push(c), c = e.charAt(B), D.test(c) ? B++ : (c = n, W === 0 && J(N));
				else s = n;
				s === n ? (B = a, a = n) : (o = [o, s], a = o);
			} else B = a, a = n;
			a === n && (a = null), o = ua(), o === n && (o = null), V = t, t = sr(a, o);
		} else B = t, t = n;
		return W--, t === n && (r = n, W === 0 && J(vt)), t;
	}
	function ca() {
		let t, r, i, a;
		if (e.charCodeAt(B) === 48 ? (t = "0", B++) : (t = n, W === 0 && J(yt)), t === n) {
			if (t = B, r = e.charAt(B), O.test(r) ? B++ : (r = n, W === 0 && J(bt)), r !== n) {
				for (i = [], a = e.charAt(B), D.test(a) ? B++ : (a = n, W === 0 && J(N)); a !== n;) i.push(a), a = e.charAt(B), D.test(a) ? B++ : (a = n, W === 0 && J(N));
				r = [r, i], t = r;
			} else B = t, t = n;
		}
		return t;
	}
	function la() {
		let t, r, i, a, o, s;
		if (W++, t = B, e.charCodeAt(B) === 48 ? (r = "0", B++) : (r = n, W === 0 && J(yt)), r === n) {
			if (r = B, e.charCodeAt(B) === 45 ? (i = "-", B++) : (i = n, W === 0 && J(A)), i === n && (i = null), a = e.charAt(B), O.test(a) ? B++ : (a = n, W === 0 && J(bt)), a !== n) {
				for (o = [], s = e.charAt(B), D.test(s) ? B++ : (s = n, W === 0 && J(N)); s !== n;) o.push(s), s = e.charAt(B), D.test(s) ? B++ : (s = n, W === 0 && J(N));
				i = [
					i,
					a,
					o
				], r = i;
			} else B = r, r = n;
		}
		return r !== n && (V = t, r = cr()), t = r, W--, t === n && (r = n, W === 0 && J(xt)), t;
	}
	function ua() {
		let t, r, i, a, o;
		if (t = B, r = e.charAt(B), le.test(r) ? B++ : (r = n, W === 0 && J(St)), r !== n) {
			if (i = e.charAt(B), b.test(i) ? B++ : (i = n, W === 0 && J(we)), i === n && (i = null), a = [], o = e.charAt(B), D.test(o) ? B++ : (o = n, W === 0 && J(N)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(B), D.test(o) ? B++ : (o = n, W === 0 && J(N));
			else a = n;
			a === n ? (B = t, t = n) : (r = [
				r,
				i,
				a
			], t = r);
		} else B = t, t = n;
		return t;
	}
	function da() {
		let t, r, i, a;
		if (W++, t = B, e.charCodeAt(B) === 34 ? (r = "\"", B++) : (r = n, W === 0 && J(Ct)), r !== n) {
			for (i = [], a = fa(); a !== n;) i.push(a), a = fa();
			e.charCodeAt(B) === 34 ? (a = "\"", B++) : (a = n, W === 0 && J(Ct)), a === n ? (B = t, t = n) : (V = t, t = lr(i));
		} else B = t, t = n;
		if (t === n) {
			if (t = B, e.charCodeAt(B) === 39 ? (r = "'", B++) : (r = n, W === 0 && J(P)), r !== n) {
				for (i = [], a = pa(); a !== n;) i.push(a), a = pa();
				e.charCodeAt(B) === 39 ? (a = "'", B++) : (a = n, W === 0 && J(P)), a === n ? (B = t, t = n) : (V = t, t = ur(i));
			} else B = t, t = n;
		}
		return W--, t === n && (r = n, W === 0 && J(Te)), t;
	}
	function fa() {
		let t, r, i;
		return t = B, r = B, W++, i = e.charAt(B), ue.test(i) ? B++ : (i = n, W === 0 && J(F)), W--, i === n ? r = void 0 : (B = r, r = n), r === n ? (B = t, t = n) : (i = ma(), i === n ? (B = t, t = n) : (V = t, t = dr(i))), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && J(M)), r === n ? (B = t, t = n) : (e.charCodeAt(B) === 34 ? (i = "\"", B++) : (i = n, W === 0 && J(Ct)), i === n ? (B = t, t = n) : (V = t, t = fr())), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && J(M)), r === n ? (B = t, t = n) : (i = ha(), i === n ? (B = t, t = n) : (V = t, t = pr(i))))), t;
	}
	function pa() {
		let t, r, i;
		return t = B, r = B, W++, i = e.charAt(B), de.test(i) ? B++ : (i = n, W === 0 && J(I)), W--, i === n ? r = void 0 : (B = r, r = n), r === n ? (B = t, t = n) : (i = ma(), i === n ? (B = t, t = n) : (V = t, t = mr(i))), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && J(M)), r === n ? (B = t, t = n) : (e.charCodeAt(B) === 39 ? (i = "'", B++) : (i = n, W === 0 && J(P)), i === n ? (B = t, t = n) : (V = t, t = hr())), t === n && (t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && J(M)), r === n ? (B = t, t = n) : (i = ha(), i === n ? (B = t, t = n) : (V = t, t = gr(i))))), t;
	}
	function ma() {
		let t, r, i, a;
		return t = e.charAt(B), fe.test(t) ? B++ : (t = n, W === 0 && J(wt)), t === n && (t = B, r = B, i = e.charAt(B), se.test(i) ? B++ : (i = n, W === 0 && J(gt)), i === n ? (B = r, r = n) : (a = e.charAt(B), ce.test(a) ? B++ : (a = n, W === 0 && J(_t)), a === n ? (B = r, r = n) : (i = [i, a], r = i)), t = r === n ? r : e.substring(t, B)), t;
	}
	function ha() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = B, e.charCodeAt(B) === 92 ? (r = "\\", B++) : (r = n, W === 0 && J(M)), r !== n && (V = t, r = _r()), t = r, t === n && (t = B, e.charCodeAt(B) === 47 ? (r = "/", B++) : (r = n, W === 0 && J(dt)), r !== n && (V = t, r = vr()), t = r, t === n && (t = B, e.charCodeAt(B) === 98 ? (r = "b", B++) : (r = n, W === 0 && J(L)), r !== n && (V = t, r = yr()), t = r, t === n && (t = B, e.charCodeAt(B) === 102 ? (r = "f", B++) : (r = n, W === 0 && J(Tt)), r !== n && (V = t, r = br()), t = r, t === n && (t = B, e.charCodeAt(B) === 110 ? (r = "n", B++) : (r = n, W === 0 && J(Et)), r !== n && (V = t, r = xr()), t = r, t === n && (t = B, e.charCodeAt(B) === 114 ? (r = "r", B++) : (r = n, W === 0 && J(Dt)), r !== n && (V = t, r = Sr()), t = r, t === n && (t = B, e.charCodeAt(B) === 116 ? (r = "t", B++) : (r = n, W === 0 && J(Ot)), r !== n && (V = t, r = Cr()), t = r, t === n && (t = B, e.charCodeAt(B) === 117 ? (r = "u", B++) : (r = n, W === 0 && J(kt)), r === n ? (B = t, t = n) : (i = B, a = B, o = e.charAt(B), pe.test(o) ? B++ : (o = n, W === 0 && J(At)), o === n ? (B = a, a = n) : (s = e.charAt(B), me.test(s) ? B++ : (s = n, W === 0 && J(jt)), s === n ? (B = a, a = n) : (c = Z(), c === n ? (B = a, a = n) : (l = Z(), l === n ? (B = a, a = n) : (o = [
			o,
			s,
			c,
			l
		], a = o)))), i = a === n ? a : e.substring(i, B), i === n ? (B = t, t = n) : (e.substr(B, 2) === "\\u" ? (a = "\\u", B += 2) : (a = n, W === 0 && J(Mt)), a === n ? (B = t, t = n) : (o = B, s = B, c = e.charAt(B), pe.test(c) ? B++ : (c = n, W === 0 && J(At)), c === n ? (B = s, s = n) : (l = e.charAt(B), he.test(l) ? B++ : (l = n, W === 0 && J(Nt)), l === n ? (B = s, s = n) : (u = Z(), u === n ? (B = s, s = n) : (d = Z(), d === n ? (B = s, s = n) : (c = [
			c,
			l,
			u,
			d
		], s = c)))), o = s === n ? s : e.substring(o, B), o === n ? (B = t, t = n) : (V = t, t = wr(i, o))))), t === n && (t = B, e.charCodeAt(B) === 117 ? (r = "u", B++) : (r = n, W === 0 && J(kt)), r === n ? (B = t, t = n) : (i = B, a = B, o = Z(), o === n ? (B = a, a = n) : (s = Z(), s === n ? (B = a, a = n) : (c = Z(), c === n ? (B = a, a = n) : (l = Z(), l === n ? (B = a, a = n) : (o = [
			o,
			s,
			c,
			l
		], a = o)))), i = a === n ? a : e.substring(i, B), i === n ? (B = t, t = n) : (V = B, a = Tr(i), a = a ? n : void 0, a === n ? (B = t, t = n) : (V = t, t = Er(i)))))))))))), t;
	}
	function Z() {
		let t;
		return t = e.charAt(B), ge.test(t) ? B++ : (t = n, W === 0 && J(Pt)), t;
	}
	function Q() {
		let t;
		return t = e.charAt(B), C.test(t) ? B++ : (t = n, W === 0 && J(Oe)), t;
	}
	function $() {
		let t, r;
		for (W++, t = [], r = e.charAt(B), _e.test(r) ? B++ : (r = n, W === 0 && J(R)); r !== n;) t.push(r), r = e.charAt(B), _e.test(r) ? B++ : (r = n, W === 0 && J(R));
		return W--, t;
	}
	function ga() {
		let t, r;
		return t = B, W++, e.length > B ? (r = e.charAt(B), B++) : (r = n, W === 0 && J(pt)), W--, r === n ? t = void 0 : (B = t, t = n), t;
	}
	function _a(e) {
		return e.length > 1e3 && Ar("Member name too long (maximum 1000 characters)"), e;
	}
	G = a();
	let va = G !== n && B === e.length;
	function ya() {
		throw G !== n && B < e.length && J(Nr()), Rr(Dr, U < e.length ? jr(U) : null, U < e.length ? Ir(U, U + 1) : Ir(U, U));
	}
	if (t.peg$library) return {
		peg$result: G,
		peg$currPos: B,
		peg$FAILED: n,
		peg$maxFailExpected: Dr,
		peg$maxFailPos: U,
		peg$success: va,
		peg$throw: va ? void 0 : ya
	};
	if (va) return G;
	ya();
}
var ce = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), D = {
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
}, O = (e) => {
	throw new d(1, 1, e);
}, le = (e) => e.type === "root" || e.type === "current", ue = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
};
function de(e) {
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
		if (le(i)) r === "value" && !ue(i) && O("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
		else switch (r === "nodes" && O(`Expected a query, found ${String(i.type)}`), i.type) {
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
				let e = ce.has(i.operator) ? "value" : "any";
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
				let e = i.name, n = D[e], a = i.args;
				a.length !== n.args.length && O(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && O(`The result of ${e}() must be compared`), r === "value" && n.logical && O(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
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
			case "value": r === "test" && O("A literal must be compared");
		}
	}
}
function fe(e) {
	let t;
	try {
		t = se(e);
	} catch (e) {
		if (x(e)) throw new d(1, 1, "Expression is nested too deeply");
		if (e instanceof RangeError) throw new d(1, 1, "Expression is too large to parse");
		if (e && typeof e == "object" && "location" in e && "message" in e) {
			let t = e;
			throw new d(t.location.start.line, t.location.start.column, t.message);
		}
		throw e;
	}
	return de(t), t;
}
var pe = /* @__PURE__ */ new Set([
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
]), me = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), he = (e) => e >= 55296 && e <= 56319, ge = (e) => e >= 56320 && e <= 57343, _e = (e) => e !== void 0 && e >= "0" && e <= "9", ve = (e, t) => {
	let n = e.charCodeAt(t);
	return he(n) && ge(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : he(n) || ge(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, ye = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !pe.has(n) ? null : n === "n" ? {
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
}, be = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return me.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, xe = (e, t) => {
	let n = e[t];
	return n === "\\" ? ye(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : ve(e, t);
}, Se = (e, t) => {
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
			let t = be(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = xe(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = xe(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, Ce = (e, t) => {
	let n = t + 1, r = n;
	for (; _e(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; _e(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, we = (e) => {
	let t = e, n = "", r = 0, i = !1, a = 0;
	for (; a < t.length;) {
		let e = t[a];
		switch (e) {
			case "|":
				n += "|", i = !1, a++;
				continue;
			case "(":
				r++, n += "(", i = !1, a++;
				continue;
			case ")":
				if (r === 0) return null;
				r--, n += ")", i = !0, a++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!i) return null;
				n += e, i = !1, a++;
				continue;
			case "{": {
				let e = i ? Ce(t, a) : null;
				if (e === null) return null;
				n += e.text, i = !1, a += e.length;
				continue;
			}
			case ".":
				n += ".", a++;
				break;
			case "[": {
				let e = Se(t, a);
				if (e === null) return null;
				n += e.text, a += e.length;
				break;
			}
			case "\\":
				if (t[a + 1] === "p" || t[a + 1] === "P") {
					let e = be(t, a);
					if (e === null) return null;
					n += e.text, a += e.length;
				} else {
					let e = ye(t, a);
					if (e === null) return null;
					n += e.text === "\\-" ? "-" : e.text, a += e.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let e = ve(t, a);
				if (e === null) return null;
				n += e.text, a += e.length;
			}
		}
		i = !0;
	}
	return r === 0 ? n : null;
}, k = 1e3, Te = 1e3, Ee = 16, De = /^[dgimsuy]*$/, Oe = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, A = class extends Error {}, ke = 0, Ae = 1, je = 2, Me = 3, Ne = 4, Pe = 5, Fe = c(2, 31) - 1, Ie = (e, t) => {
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
	return e.scratch = void 0, (r.gen > Fe - t - 2 || r.step > Fe - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, Le = /* @__PURE__ */ new Set([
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
]), Re = /^\{(\d+)(?:,(\d*))?\}/, ze = /^[0-9a-fA-F]{4}/, Be = /^\(\?([ims]*)(?:-([ims]*))?:/, Ve = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, He = class {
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
		if (this.i < this.src.length) throw new A("unexpected character");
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
				let r = Be.exec(e.slice(t, t + 12));
				if (!r) throw new A("lookaround or named group");
				let i = u({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new A("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new A("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new A("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(Le.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new A("trailing backslash");
		if (r === "b" || r === "B") throw new A("word boundary");
		if (r >= "1" && r <= "9") throw new A("backreference");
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
			if (n === -1) throw new A("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && ze.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (ze.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = Infinity, this.i++;
		else if (n === "+") r = 1, i = Infinity, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = Re.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? Infinity : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > k || i !== Infinity && i > k) throw new A("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, Ue = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= k) throw new A("pattern too large");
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
		this.emit(Pe);
	}
	compile(e) {
		if (++this.work > 4 * k) throw new A("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(ke, this.atomId(e));
				return;
			case "bol":
				this.emit(Me, +!!e.multiline);
				return;
			case "eol":
				this.emit(Ne, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(Ae);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(je)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === Infinity) {
					let t = this.emit(Ae);
					this.x[t] = t + 1, this.compile(e.node), this.emit(je, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(Ae);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
				return;
		}
	}
}, We = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new He(e, r, t, n).parse(), a = new Ue(r);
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
}, Ge = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: h, stack: g, atomGen: _, atomHit: ee } = r, v = r.gen, y = r.step;
	r.gen = v + t.length + 2, r.step = y + t.length + 2;
	let b = 0, x = !1, S = (e, n, r) => {
		let s = 0;
		g[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = g[--s];
			if (h[r] !== v) switch (h[r] = v, ++c === 64 && (u(c), c = 0), i[r]) {
				case ke:
					e[n++] = r;
					break;
				case Pe: return u(c), x = !0, n;
				case je:
					g[s++] = a[r];
					break;
				case Ae:
					g[s++] = o[r], g[s++] = a[r];
					break;
				case Me:
					(b === 0 || a[r] === 1 && Ve(t.charCodeAt(b - 1))) && (g[s++] = r + 1);
					break;
				case Ne: (b === t.length || a[r] === 1 && Ve(t.charCodeAt(b))) && (g[s++] = r + 1);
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
}, Ke = (e, t, n) => {
	let r = Ie(e, t.length);
	try {
		return Ge(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, qe = 256, Je = /* @__PURE__ */ new Map(), Ye = 0, Xe = (e, t, n, r, i = !1) => {
	if (e.length > Te || t.length > 7 || !De.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = Je.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = Oe(s) > Ee ? null : We(n ? `^(?:${s})$` : s, t, i);
	Ye >= qe && (Je.clear(), Ye = 0);
	let l = Je.get(s);
	return l === void 0 && Je.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), Ye++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, Ze = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), Ke(e, t, n);
}, Qe = class {
	constructor(e) {
		this.nodes = e;
	}
}, $e = (e) => {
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
}, et = (e) => {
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
	return !$e(e);
}, tt = 256, j = /* @__PURE__ */ new Map(), nt = (e, t) => {
	let n = j.get(e);
	return n === void 0 && (n = et(e), j.size >= tt && j.clear(), j.set(Array.from(e).join(""), n)), t(e.length), n;
}, rt = /* @__PURE__ */ new Map(), it = (e, t) => {
	let n = rt.get(e);
	return n === void 0 && (n = we(e), n !== null && (n = Array.from(n).join("")), rt.size >= tt && rt.clear(), rt.set(Array.from(e).join(""), n)), t(e.length), n;
}, at = 256, ot = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > Te) c = null;
		else if (o) {
			let n = it(e, i);
			c = n === null ? null : Xe(n, t, r, i, !0);
		} else c = nt(e, i) ? Xe(e, t, r, i) : null;
		s !== void 0 && (s.size >= at && s.clear(), s.set(a, c));
	}
	return c !== null && Ze(c, n, i);
}, st = {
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
		return !T(r) || !T(i) ? !1 : ot(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !T(r) || !T(i) ? !1 : ot(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, ct = (e, t, n = p) => e === void 0 && t === void 0 || h(e, t, n), lt = (e, t, n = p) => !h(e, t, n), ut = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, dt = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return ut(n) - ut(i);
	}
	return e.length - t.length;
}, ft = (e, t, n = p) => w(e) && w(t) ? e < t : T(e) && T(t) ? (n(Math.min(e.length, t.length)), dt(e, t) < 0) : !1, M = (e, t, n = p) => ft(e, t, n) || ct(e, t, n), pt = (e, t, n = p) => w(e) && w(t) ? e > t : T(e) && T(t) ? (n(Math.min(e.length, t.length)), dt(e, t) > 0) : !1, mt = (e, t, n = p) => pt(e, t, n) || ct(e, t, n), ht = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, gt = (e, t, n) => {
	let r = b(e);
	for (let i = 0; i < r; i++) {
		let r = _(e, i);
		if (n(1 + ht(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, _t = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, N = (e) => typeof e == "string" && e.length + 1 > ee, vt = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = b(e);
	for (let n = 0; n < a; n++) {
		let r = _(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), N(r) ? i.long.push(r) : i.set.add(_t(r));
	}
	return n?.set(e, i), i;
}, yt = ({ set: e, long: t }, n, r) => {
	if (N(n)) {
		for (let e of t) if (r(1 + ht(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(_t(n)));
}, bt = (e, t, n) => {
	let r = b(e);
	for (let i = 0; i < r; i++) if (n(), g(e, i) && t(e[i])) return !0;
	return !1;
}, xt = {
	eq: ct,
	ne: lt,
	lt: ft,
	le: M,
	gt: pt,
	ge: mt,
	in: (e, t, n = p) => S(t) ? gt(t, e, n) !== -1 : !1,
	nin: (e, t, n = p) => S(t) ? gt(t, e, n) === -1 : !1,
	subsetof: (e, t, n = p, r) => {
		if (!S(e) || !S(t)) return !1;
		let i = vt(t, n, r);
		return !bt(e, (e) => !yt(i, e, n), n);
	},
	anyof: (e, t, n = p, r) => {
		if (!S(e) || !S(t)) return !1;
		let i = vt(t, n, r);
		return bt(e, (e) => yt(i, e, n), n);
	},
	noneof: (e, t, n = p, r) => {
		if (!S(e) || !S(t)) return !1;
		let i = vt(t, n, r);
		return !bt(e, (e) => yt(i, e, n), n);
	},
	sizeof: (e, t) => !S(e) && !T(e) || !S(t) && !T(t) ? !1 : (S(e) ? b(e) : e.length) === (S(t) ? b(t) : t.length),
	size: (e, t) => !S(e) && !T(e) || !w(t) ? !1 : (S(e) ? b(e) : e.length) === t
}, St = (e) => !S(e) && !T(e) ? !1 : (S(e) ? b(e) : e.length) === 0, Ct = (e, t, n, r = p, i) => !T(e) || !T(t) ? !1 : ot(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), P = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), F = (e, t) => e.concat(`[${t}]`), I = (e, t) => e < 0 ? t + e : e, wt = (e, t) => {
	let n = b(e), r = I(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: g(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, L = (e, t) => {
	for (let n of t) e.push(n);
}, Tt = 1e6, Et = 100, Dt = 1e6, Ot = 20, kt = 1e4, At = 1e4, jt = class {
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
				else if (++e.holes > At) {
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
}, Mt = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, P(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = P(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = b(e);
			for (let r = 0; r < n; r++) this.tick(), g(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new jt(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(kt, Math.ceil((this.retained - this.retainedLimit) / Ot))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new f(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(Tt, Et * e.weight) + t, this.retainedLimit = Math.max(Dt, Ot * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new jt(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(kt, Math.ceil((this.steps - this.stepLimit) / Et))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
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
						paths: F(t, r)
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
			let r = wt(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: F(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (S(e)) {
				let r = wt(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: F(t, r.index)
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
			let r = b(e), i = n.step ?? 1;
			if (i === 0) return [];
			let a, o;
			i > 0 ? (a = n.start === null ? 0 : I(n.start, r), o = n.end === null ? r : I(n.end, r)) : (a = n.start === null ? r - 1 : I(n.start, r), o = n.end === null ? -r - 1 : I(n.end, r));
			let s, c;
			i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: g(e, u) ? e[u] : void 0,
				paths: F(t, u)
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
					L(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": L(n, this.handleBracketExpressionContent(e, r));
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
						L(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						L(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						E(e) && (this.retain(), n.push(e));
						break;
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
							paths: F(e.parent.paths, t)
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
			if (t.operator === "empty") return St(n);
			if (t.operator === "reg") return Ct(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = xt[t.operator];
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
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new Qe(r.value) : new Qe(E(r?.value) ? [r?.value] : []);
			}), i = st[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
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
							paths: F(e.paths, i)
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
				if (o === null) L(n, a);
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
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? Tt, this.retainedLimit = this.adaptiveLimit ? Dt : Infinity;
	}
}, Nt = (e, t, n) => {
	let r = fe(t), i = new Mt(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? ne(i) ? [] : [i.value] : i?.value;
}, Pt = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = Nt(e, i, n);
		E(t) && r.push(t);
	}
	return r;
}, R = (e, t, n = {}) => {
	try {
		return S(t) ? Pt(e, t, n) : Nt(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, Ft = {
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
}, It = (e, t, n = !1) => {
	let i = r[e.templateKey];
	if (i === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let a = R(t, e.destinationPath?.jsonPath, { returnArray: !0 }), o = Ft[e.destinationPath?.action];
	return o?.(a[0], i), n && console.log("template : ", a, i), n && console.log("state : ", t), t;
}, Lt = (e) => typeof e == "object" && !!e && !Array.isArray(e), Rt = (e, t) => {
	if (!Lt(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = z(t, i);
	return n;
}, zt = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => z(t, e));
}, Bt = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, Vt = (e, t, n) => Bt(e, t, n), Ht = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, Ut = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, Wt = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: Ut,
		applyTemplate: e
	});
}, z = (e, t, n) => {
	let r = e, i = t;
	n && console.log("localElement, localTemplate : ", r, i), Ht(r, i, n);
	let a = structuredClone(i);
	return typeof a == "string" ? Bt(a, r) : (typeof a != "object" || !a || ("textContent" in a && (a.textContent = Vt(a?.textContent, r, n)), "attributes" in a && (a.attributes = Rt(a?.attributes, r)), "children" in a && (a.children = zt(a?.children, r))), a);
};
Wt(z);
// node_modules/json-transformer-funcs-one-dimension/src/v11/guard/index.js
var Gt = (e, t, n) => {
	if (n && (console.log("inSource : ", e), console.log("inTemplate : ", t)), !Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	if (!t || typeof t != "object" && typeof t != "string" && Array.isArray(inElement)) throw TypeError("inTemplate must be an object or string");
	return !0;
}, Kt = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.10.1"
}, qt = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: Kt,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, Jt = (e, t, n) => {
	let r = e, i = t;
	return Gt(r, i, n), r.map((e) => z(e, i, n));
};
qt((e, t) => {
	let n = e;
	return Gt(n, t), n.map((e) => z(e, e[t]));
}, Jt);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var Yt = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = z(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? Jt(a, r) : [], i;
}), Xt = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => Yt({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), Zt = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return Yt({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, Qt = {
	applyTemplate: (e, t) => {
		let n = r[e.templateKey];
		return z(t, n);
	},
	fromCollection: (e, t) => {
		let n = r[e.templateKey];
		return Jt(t, n);
	},
	rowOnColumn: (e, t) => Xt({
		columns: t.columns,
		data: t.rows,
		columnSpec: r[e.templateKey?.columnKey],
		rowSpec: r[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => Zt({
		columns: t.columns,
		data: t.rows,
		columnSpec: r[e.templateKey?.columnKey],
		rowSpec: r[e.templateKey?.rowKey]
	})
}, $t = (e, t) => {
	let n = Qt[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, en = {
	applyTemplate: (e, t) => R(t, e.sourcePath),
	fromCollection: (e, t) => R(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: R(t, e.sourcePath?.columns),
		rows: R(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: R(t, e.sourcePath?.columns),
		rows: R(t, e.sourcePath?.rows)
	})
}, tn = (e, t) => {
	let n = en[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, nn = (e, t) => e.skipIf && R(t.base, e.skipIf, { returnArray: !0 }).length > 0, rn = (e, t, n) => {
	let r = R(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	e.func === "applyTemplate" ? r[0]?.push(n) : r[0]?.push(...n);
}, an = {
	name: "json-renderers-run-instructions-steps-single",
	version: "1.4.1"
}, on = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps.single = {
		meta: an,
		runInstructions: e
	});
}, sn = (e, t, n = !1) => {
	if (n && console.log("start : ", e, t), nn(e, t)) return t;
	if (e.func === null) return It(e, t, n);
	let r = tn(e, t);
	n && console.log("source : ", r);
	let i = $t(e, r);
	return n && console.log("result : ", i), rn(e, t, i), n && console.log("state : ", t), t;
};
on(sn);
export { sn as default };
