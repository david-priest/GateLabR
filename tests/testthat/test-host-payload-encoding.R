# Assay and event-index payloads are served with Content-Encoding: identity, so httpuv sends the
# file as written rather than gzip-compressing it for a browser that accepts gzip. Synthetic values.

test_that("a payload response names its encoding as identity", {
  path <- tempfile(fileext = ".f32")
  writeBin(c(1.25, 2.5), path, size = 4L, endian = "little")
  response <- GateLabR:::.gatelabr_binary_file_response(path)
  expect_s3_class(response, "httpResponse")
  expect_identical(response$headers[["Content-Encoding"]], "identity")
  expect_identical(response$headers[["Cache-Control"]], "no-store")
  expect_identical(response$headers[["X-Content-Type-Options"]], "nosniff")
  expect_identical(response$content, list(file = path, owned = TRUE))
  unlink(path)
})

test_that("httpuv sends the payload's file as written to a client that accepts gzip", {
  skip_on_cran()
  skip_if_not_installed("httpuv")
  curl <- Sys.which("curl")
  skip_if(!nzchar(curl), "curl is not available")

  payload <- tempfile(fileext = ".f32")
  set.seed(1)
  writeBin(asinh((round(exp(4 + stats::rnorm(250000))) - 30) / 5), payload, size = 4L, endian = "little")
  expected <- readBin(payload, "raw", n = file.info(payload)$size)
  served <- tempfile(fileext = ".f32")
  file.copy(payload, served)
  response <- GateLabR:::.gatelabr_binary_file_response(served)

  app <- list(call = function(req) {
    list(
      status = response$status,
      headers = c(list(`Content-Type` = response$content_type), response$headers),
      body = response$content
    )
  })
  port <- httpuv::randomPort()
  server <- httpuv::startServer("127.0.0.1", port, app)
  on.exit(httpuv::stopServer(server), add = TRUE)

  body <- tempfile()
  head <- tempfile()
  done <- tempfile()
  system2(
    "sh",
    c("-c", shQuote(sprintf(
      "%s -s -H 'Accept-Encoding: gzip, deflate, br' -D %s -o %s http://127.0.0.1:%d/payload; touch %s",
      shQuote(curl), shQuote(head), shQuote(body), port, shQuote(done)
    ))),
    wait = FALSE
  )
  deadline <- Sys.time() + 20
  while (!file.exists(done) && Sys.time() < deadline) httpuv::service(50)
  expect_true(file.exists(done))

  headers <- tolower(readLines(head))
  expect_true(any(grepl("^content-encoding: identity", headers)))
  expect_false(any(grepl("^content-encoding: gzip", headers)))
  expect_true(any(grepl(sprintf("^content-length: %d", length(expected)), headers)))
  expect_identical(readBin(body, "raw", n = length(expected) + 1L), expected)
  unlink(c(payload, body, head, done))
})
