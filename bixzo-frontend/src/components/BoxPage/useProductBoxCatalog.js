"use client";

import {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
  useSyncExternalStore,
} from "react";
import { productBoxService } from "@/api/productBoxService";
import { getApiErrorMessage } from "@/api/authService";

const PAGE_LIMIT = 8;
const CITY_STORAGE_KEY = "bixzo_selected_city";
const CITY_CHANGE_EVENT = "bixzo_city_change";
const DEFAULT_CITY = "Hyderabad";

export const SORT_OPTIONS = [
  { value: "latest", label: "Latest" },
  { value: "featured", label: "Featured" },
  { value: "price_asc", label: "Low to High" },
  { value: "price_desc", label: "High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
  { value: "name_desc", label: "Name: Z to A" },
];

function subscribeCity(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CITY_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CITY_CHANGE_EVENT, callback);
  };
}

function getCitySnapshot() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(CITY_STORAGE_KEY)?.trim() || DEFAULT_CITY;
}

function getCityServerSnapshot() {
  return "";
}

export function useSelectedCity() {
  const selectedCity = useSyncExternalStore(
    subscribeCity,
    getCitySnapshot,
    getCityServerSnapshot
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem(CITY_STORAGE_KEY)) {
      localStorage.setItem(CITY_STORAGE_KEY, DEFAULT_CITY);
      window.dispatchEvent(
        new CustomEvent(CITY_CHANGE_EVENT, { detail: DEFAULT_CITY })
      );
    }
  }, []);

  return selectedCity;
}

function matchesLevelFilter(boxId, boxName, targetOption) {
  const normalizedTarget = String(targetOption?.label || "").trim().toLowerCase();
  const normalizedBoxName = String(boxName || "").trim().toLowerCase();

  if (targetOption?.id) {
    if (boxId) {
      return boxId === targetOption.id;
    }
    return Boolean(normalizedBoxName) && normalizedBoxName === normalizedTarget;
  }

  return Boolean(normalizedBoxName) && normalizedBoxName === normalizedTarget;
}

export function useProductBoxCatalog(categorySlug) {
  const selectedCity = useSelectedCity();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedLevel2Key, setSelectedLevel2Key] = useState("ALL");
  const [selectedLevel3Key, setSelectedLevel3Key] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  const [categoryTree, setCategoryTree] = useState({
    category: null,
    level2: [],
    level3ByParent: {},
    allLevel3: [],
  });
  const [discoveredBySlug, setDiscoveredBySlug] = useState({});

  const discoveredLevel2 = useMemo(
    () => discoveredBySlug[categorySlug]?.level2 || [],
    [discoveredBySlug, categorySlug]
  );
  const discoveredLevel3 = useMemo(
    () => discoveredBySlug[categorySlug]?.level3 || [],
    [discoveredBySlug, categorySlug]
  );

  const [boxes, setBoxes] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const heroRef = useRef(null);
  const loadMoreRef = useRef(null);
  const requestSeqRef = useRef(0);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const updateHeroVisibility = () => {
      const heroEl = heroRef.current;
      if (!heroEl) {
        setIsScrolled(false);
        return;
      }
      const headerHeight =
        window.innerWidth < 600 ? 58 : window.innerWidth < 900 ? 62 : 70;
      const rect = heroEl.getBoundingClientRect();
      setIsScrolled(rect.bottom <= headerHeight);
    };

    updateHeroVisibility();
    window.addEventListener("scroll", updateHeroVisibility, { passive: true });
    window.addEventListener("resize", updateHeroVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeroVisibility);
      window.removeEventListener("resize", updateHeroVisibility);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    productBoxService
      .getPublicCategoryTree(categorySlug, { signal: controller.signal })
      .then((tree) => {
        setCategoryTree(tree);
      })
      .catch((err) => {
        if (err?.name !== "CanceledError" && err?.code !== "ERR_CANCELED") {
          console.warn(
            `Could not load ${categorySlug} category tree:`,
            err?.message
          );
        }
      });
    return () => controller.abort();
  }, [categorySlug]);

  const level2Options = useMemo(() => {
    const options = [{ key: "ALL", id: "", label: "All" }];
    const seenByName = new Set(["all"]);

    categoryTree.level2.forEach((cat) => {
      const label = String(cat.name || "").trim();
      const normalized = label.toLowerCase();
      if (!normalized || seenByName.has(normalized)) return;
      seenByName.add(normalized);
      options.push({
        key: cat.id,
        id: cat.id,
        label,
        slug: cat.slug || "",
      });
    });

    discoveredLevel2.forEach((sub) => {
      const label = String(sub.name || "").trim();
      const normalized = label.toLowerCase();
      if (!normalized || seenByName.has(normalized)) return;
      seenByName.add(normalized);
      options.push({
        key: sub.subcategoryId || `l2:${normalized}`,
        id: sub.subcategoryId || "",
        label,
        slug: "",
      });
    });

    return options;
  }, [categoryTree.level2, discoveredLevel2]);

  const activeLevel2 = useMemo(
    () =>
      level2Options.find((opt) => opt.key === selectedLevel2Key) ||
      level2Options[0],
    [level2Options, selectedLevel2Key]
  );

  const level3Options = useMemo(() => {
    const treeLevel3 =
      activeLevel2.key === "ALL"
        ? categoryTree.allLevel3
        : activeLevel2.id
        ? categoryTree.level3ByParent[activeLevel2.id] || []
        : [];

    const options = [];
    const seenByName = new Set();

    treeLevel3.forEach((cat) => {
      const label = String(cat.name || "").trim();
      const normalized = label.toLowerCase();
      if (!normalized || seenByName.has(normalized)) return;
      seenByName.add(normalized);
      options.push({
        key: cat.id,
        id: cat.id,
        parentId: cat.parent_id || "",
        label,
      });
    });

    const activeLabelLower = activeLevel2.label.trim().toLowerCase();

    discoveredLevel3.forEach((sub) => {
      const label = String(sub.name || "").trim();
      const normalized = label.toLowerCase();
      if (!normalized || seenByName.has(normalized)) {
        return;
      }

      if (activeLevel2.key !== "ALL") {
        if (activeLevel2.id && sub.subcategoryId) {
          if (sub.subcategoryId !== activeLevel2.id) return;
        } else if (sub.subcategoryName) {
          if (sub.subcategoryName.toLowerCase() !== activeLabelLower) return;
        } else {
          return;
        }
      }

      seenByName.add(normalized);
      options.push({
        key: sub.subSubcategoryId || `l3:${normalized}`,
        id: sub.subSubcategoryId || "",
        parentId: sub.subcategoryId || "",
        label,
      });
    });

    return options;
  }, [
    activeLevel2.key,
    activeLevel2.id,
    activeLevel2.label,
    categoryTree.allLevel3,
    categoryTree.level3ByParent,
    discoveredLevel3,
  ]);

  const activeLevel3 = useMemo(
    () => level3Options.find((opt) => opt.key === selectedLevel3Key) || null,
    [level3Options, selectedLevel3Key]
  );

  const handleSelectLevel2 = useCallback(
    (nextKey) => {
      setSelectedLevel2Key(nextKey);
      if (nextKey === "ALL") return;

      const nextLevel2 = level2Options.find((opt) => opt.key === nextKey);
      const nextLabelLower = String(nextLevel2?.label || "")
        .trim()
        .toLowerCase();

      const validTreeChildren = nextLevel2?.id
        ? categoryTree.level3ByParent[nextLevel2.id] || []
        : [];
      const stillValidInTree = validTreeChildren.some(
        (c) => c.id === selectedLevel3Key
      );
      const stillValidInDiscovered = discoveredLevel3.some((sub) => {
        const subKey =
          sub.subSubcategoryId || `l3:${sub.name.trim().toLowerCase()}`;
        if (subKey !== selectedLevel3Key) return false;
        if (nextLevel2?.id && sub.subcategoryId) {
          return sub.subcategoryId === nextLevel2.id;
        }
        return (
          !sub.subcategoryName ||
          sub.subcategoryName.toLowerCase() === nextLabelLower
        );
      });

      if (!stillValidInTree && !stillValidInDiscovered) {
        setSelectedLevel3Key("");
      }
    },
    [
      categoryTree.level3ByParent,
      discoveredLevel3,
      level2Options,
      selectedLevel3Key,
    ]
  );

  const handleToggleLevel3 = useCallback((nextKey) => {
    setSelectedLevel3Key((prev) => (prev === nextKey ? "" : nextKey));
  }, []);

  const isFeaturedOnly = sortBy === "featured";
  const level1CategoryId = categoryTree.category?.id || "";

  const fetchProductBoxes = useCallback(
    async (targetPage, append) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;
      const seq = ++requestSeqRef.current;

      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
        setErrorMsg("");
      }

      try {
        const params = {
          category: categorySlug,
          page: targetPage,
          limit: PAGE_LIMIT,
        };

        if (level1CategoryId) {
          params.category_id = level1CategoryId;
        }

        if (activeLevel2.key !== "ALL") {
          if (activeLevel2.id) {
            params.subcategory_id = activeLevel2.id;
          } else {
            params.subcategory = activeLevel2.label;
          }
        }

        if (activeLevel3) {
          if (activeLevel3.id) {
            params.sub_subcategory_id = activeLevel3.id;
          } else {
            params.sub_subcategory_label = activeLevel3.label;
          }
        }

        if (selectedCity) {
          params.city = selectedCity;
        }

        if (debouncedSearch) {
          params.search = debouncedSearch;
        }

        if (isFeaturedOnly) {
          params.featured = "true";
        }

        const result = await productBoxService.getProductBoxes(params, {
          signal: controller.signal,
        });

        if (seq !== requestSeqRef.current) return;

        const incoming = result.items || [];

        setDiscoveredBySlug((prev) => {
          const current = prev[categorySlug] || { level2: [], level3: [] };
          const seenL2 = new Set(
            current.level2.map((item) => item.name.toLowerCase())
          );
          const seenL3 = new Set(
            current.level3.map(
              (item) =>
                `${item.subcategoryName.toLowerCase()}::${item.name.toLowerCase()}`
            )
          );
          const additionsL2 = [];
          const additionsL3 = [];

          incoming.forEach((box) => {
            const subName = String(box.subcategory || "").trim();
            if (subName && !seenL2.has(subName.toLowerCase())) {
              seenL2.add(subName.toLowerCase());
              additionsL2.push({
                name: subName,
                subcategoryId: box.subcategory_id || "",
              });
            }

            const subSubName = String(
              box.sub_subcategory_label || box.sub_subcategory || ""
            ).trim();
            const dedupeKey = `${subName.toLowerCase()}::${subSubName.toLowerCase()}`;
            if (subSubName && !seenL3.has(dedupeKey)) {
              seenL3.add(dedupeKey);
              additionsL3.push({
                name: subSubName,
                subSubcategoryId: box.sub_subcategory_id || "",
                subcategoryId: box.subcategory_id || "",
                subcategoryName: subName,
              });
            }
          });

          if (additionsL2.length === 0 && additionsL3.length === 0) {
            return prev;
          }

          return {
            ...prev,
            [categorySlug]: {
              level2:
                additionsL2.length > 0
                  ? [...current.level2, ...additionsL2]
                  : current.level2,
              level3:
                additionsL3.length > 0
                  ? [...current.level3, ...additionsL3]
                  : current.level3,
            },
          };
        });

        setBoxes((prev) => {
          if (!append) return incoming;
          const existingIds = new Set(prev.map((item) => item.id));
          const uniqueIncoming = incoming.filter(
            (item) => !existingIds.has(item.id)
          );
          return [...prev, ...uniqueIncoming];
        });

        setPage(result.pagination.page);
        setHasMore(Boolean(result.pagination.hasMore));
      } catch (err) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
          return;
        }
        if (seq !== requestSeqRef.current) return;
        setErrorMsg(
          getApiErrorMessage(err, `Unable to load ${categorySlug} product boxes.`)
        );
        if (!append) {
          setBoxes([]);
        }
        setHasMore(false);
      } finally {
        if (seq === requestSeqRef.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [
      categorySlug,
      level1CategoryId,
      activeLevel2.key,
      activeLevel2.id,
      activeLevel2.label,
      activeLevel3,
      selectedCity,
      debouncedSearch,
      isFeaturedOnly,
    ]
  );

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) {
        fetchProductBoxes(1, false);
      }
    });

    return () => {
      active = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchProductBoxes]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || loading || loadingMore || errorMsg) return;
    fetchProductBoxes(page + 1, true);
  }, [hasMore, loading, loadingMore, errorMsg, fetchProductBoxes, page]);

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          handleLoadMore();
        }
      },
      { rootMargin: "250px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [handleLoadMore]);

  useEffect(() => {
    const onScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 300) {
        handleLoadMore();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [handleLoadMore]);

  const filteredProducts = useMemo(() => {
    const list = boxes.filter((box) => {
      if (
        activeLevel2.key !== "ALL" &&
        !matchesLevelFilter(box.subcategory_id, box.subcategory, activeLevel2)
      ) {
        return false;
      }
      if (
        activeLevel3 &&
        !matchesLevelFilter(
          box.sub_subcategory_id,
          box.sub_subcategory_label || box.sub_subcategory,
          activeLevel3
        )
      ) {
        return false;
      }
      return true;
    });

    switch (sortBy) {
      case "featured":
        return [...list].sort(
          (a, b) =>
            Number(b.isFeatured) - Number(a.isFeatured) ||
            a.sortOrder - b.sortOrder
        );
      case "price_asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price_desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "name_asc":
        return [...list].sort((a, b) =>
          String(a.name).localeCompare(String(b.name), undefined, {
            sensitivity: "base",
          })
        );
      case "name_desc":
        return [...list].sort((a, b) =>
          String(b.name).localeCompare(String(a.name), undefined, {
            sensitivity: "base",
          })
        );
      case "latest":
      default:
        return list;
    }
  }, [boxes, activeLevel2, activeLevel3, sortBy]);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || "Latest";

  const retryLoad = useCallback(() => {
    fetchProductBoxes(1, false);
  }, [fetchProductBoxes]);

  return {
    search,
    setSearch,
    sortBy,
    setSortBy,
    currentSortLabel,
    level2Options,
    activeLevel2,
    handleSelectLevel2,
    level3Options,
    activeLevel3,
    handleToggleLevel3,
    filteredProducts,
    loading,
    loadingMore,
    errorMsg,
    isScrolled,
    heroRef,
    loadMoreRef,
    retryLoad,
  };
}
